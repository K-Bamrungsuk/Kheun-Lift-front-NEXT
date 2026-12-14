"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { errorMessage } from "@/lib/api";
import { login } from "../api";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { WorkingOverlay } from "@/components/ui/working-overlay";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    startTransition(async () => {
      try {
        await login(String(form.get("email")), String(form.get("password")));
        toast.success("Welcome back");
        router.replace("/dashboard");
        router.refresh();
      } catch (err) {
        setError(errorMessage(err));
      }
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="mt-6 space-y-5">
      <Field id="email" label="Email" type="email" autoComplete="email" />
      <PasswordField
        id="password"
        label="Password"
        autoComplete="current-password"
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
        Log in
      </button>
      {pending && <WorkingOverlay label="Logging in" />}
    </form>
  );
}
