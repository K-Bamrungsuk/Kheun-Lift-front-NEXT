"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { errorMessage } from "@/lib/api";
import { forgotPassword, resetPassword } from "../api";
import { CodeField } from "../components/code-field";
import { ResendCodeButton } from "../components/resend-code-button";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { WorkingOverlay } from "@/components/ui/working-overlay";

export function ResetPasswordForm() {
  const router = useRouter();
  const email = useSearchParams().get("email") ?? "";
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      email: String(form.get("email")),
      code: String(form.get("code")),
      password: String(form.get("password")),
    };
    setError("");
    startTransition(async () => {
      try {
        await resetPassword(body);
        toast.success("Password updated. Please log in.");
        router.replace("/login");
      } catch (err) {
        setError(errorMessage(err));
      }
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="mt-6 space-y-5">
      <Field id="email" label="Email" type="email" autoComplete="email" defaultValue={email} readOnly={email !== ""} />
      <div>
        <CodeField />
        <ResendCodeButton
          send={forgotPassword}
          sentMessage="If the email has an account, a new code is on its way."
        />
      </div>
      <PasswordField
        id="password"
        label="New password"
        autoComplete="new-password"
        minLength={6}
        maxLength={1024}
      />
      {error && (
        <p className="text-sm text-danger">
          {error}
        </p>
      )}
      <SubmitButton pending={pending}>Update password</SubmitButton>
      {pending && <WorkingOverlay label="Updating password" />}
    </form>
  );
}
