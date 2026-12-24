"use client";

import { useRouter } from "next/navigation";
import { forgotPassword } from "../api";
import { useAuthSubmit } from "../use-auth-submit";
import { Field } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { WorkingOverlay } from "@/components/ui/working-overlay";

export function ForgotPasswordForm() {
  const router = useRouter();
  const { error, pending, run } = useAuthSubmit();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    run(async () => {
      await forgotPassword(email);
      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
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
      <SubmitButton pending={pending}>Send OTP</SubmitButton>
      {pending && <WorkingOverlay label="Sending OTP" />}
    </form>
  );
}
