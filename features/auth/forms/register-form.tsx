"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { errorMessage } from "@/lib/api";
import { login, register } from "../api";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { WorkingOverlay } from "@/components/ui/working-overlay";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    setError("");
    startTransition(async () => {
      try {
        await register({ username: String(form.get("username")), email, password });
      } catch (err) {
        setError(errorMessage(err));
        return;
      }

      // Go sets no session on register, so log in now; if that fails, the user logs in by hand.
      const next = await login(email, password).then(
        () => "/dashboard",
        () => "/login",
      );
      toast.success("Account created");
      router.replace(next);
      router.refresh();
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="mt-6 space-y-5">
      <Field
        id="username"
        label="Username"
        autoComplete="username"
        maxLength={20}
      />
      <Field id="email" label="Email" type="email" autoComplete="email" />
      <PasswordField
        id="password"
        label="Password"
        autoComplete="new-password"
        minLength={6}
      />
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="flex min-h-12 w-full items-center justify-center rounded-xl bg-accent px-4 font-semibold text-background disabled:opacity-60"
      >
        Create account
      </button>
      {pending && <WorkingOverlay label="Creating account" />}
    </form>
  );
}
