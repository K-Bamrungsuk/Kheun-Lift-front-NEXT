"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { errorMessage } from "@/lib/api";
import { login } from "../api";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { SubmitButton } from "@/components/ui/submit-button";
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
      <div>
        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
        />
        <Link
          href="/forgot-password"
          className="ml-auto flex min-h-11 w-fit items-center text-xs font-semibold text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
        >
          Forgot password?
        </Link>
      </div>
      {error && (
        <p className="text-sm text-danger">
          {error}
        </p>
      )}
      <SubmitButton pending={pending}>Log in</SubmitButton>
      {pending && <WorkingOverlay label="Logging in" />}
    </form>
  );
}
