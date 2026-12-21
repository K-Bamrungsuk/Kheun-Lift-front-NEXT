"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { errorMessage } from "@/lib/api";
import { register, verifyRegistration } from "../api";
import { CodeField } from "../components/code-field";
import { ResendCodeButton } from "../components/resend-code-button";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { WorkingOverlay } from "@/components/ui/working-overlay";

export function VerifyRegistrationForm({ email }: { email: string }) {
  const router = useRouter();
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
        await verifyRegistration(body);
        toast.success("Account created");
        router.replace("/dashboard");
        router.refresh();
      } catch (err) {
        setError(errorMessage(err));
      }
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="mt-6 space-y-5">
      <Field id="email" label="Email" type="email" autoComplete="email" defaultValue={email} readOnly />
      <div>
        <CodeField />
        <ResendCodeButton
          send={register}
          sentMessage="If this email is not registered yet, a new code is on its way."
        />
      </div>
      <PasswordField
        id="password"
        label="Password"
        autoComplete="new-password"
        minLength={6}
        maxLength={1024}
      />
      {error && (
        <p className="text-sm text-danger">
          {error}
        </p>
      )}
      <SubmitButton pending={pending}>Create account</SubmitButton>
      {pending && <WorkingOverlay label="Creating account" />}
    </form>
  );
}
