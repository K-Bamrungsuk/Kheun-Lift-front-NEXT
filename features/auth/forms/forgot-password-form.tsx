"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { errorMessage } from "@/lib/api";
import { forgotPassword } from "../api";
import { Field } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { WorkingOverlay } from "@/components/ui/working-overlay";

export function ForgotPasswordForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    setError("");
    startTransition(async () => {
      try {
        await forgotPassword(email);
        router.push(`/reset-password?email=${encodeURIComponent(email)}`);
      } catch (err) {
        setError(errorMessage(err));
      }
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="mt-6 space-y-5">
      <Field id="email" label="Email" type="email" autoComplete="email" />
      {error && (
        <p className="text-sm text-danger">
          {error}
        </p>
      )}
      <SubmitButton pending={pending}>Send code</SubmitButton>
      {pending && <WorkingOverlay label="Sending code" />}
    </form>
  );
}
