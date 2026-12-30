"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { forgotPassword, resetPassword } from "../api";
import { OtpField } from "../components/otp-field";
import { ResendOtpButton } from "../components/resend-otp-button";
import { useAuthSubmit } from "../use-auth-submit";
import { Field } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { WorkingOverlay } from "@/components/ui/working-overlay";

export function ResetPasswordForm() {
  const router = useRouter();
  const email = useSearchParams().get("email") ?? "";
  const { error, setError, pending, run } = useAuthSubmit();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      email: String(form.get("email")),
      otp: String(form.get("otp")),
      password: String(form.get("password")),
    };
    if (body.password !== form.get("confirmPassword")) return setError("Passwords do not match.");
    run(async () => {
      await resetPassword(body);
      toast.success("Password updated. Please log in.");
      router.replace("/login");
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="mt-6 space-y-5">
      <Field id="email" label="Email" type="email" autoComplete="email" defaultValue={email} readOnly={email !== ""} />
      <div>
        <OtpField />
        <ResendOtpButton
          send={forgotPassword}
          sentMessage="If the email has an account, a new OTP is on its way."
        />
      </div>
      <PasswordField
        id="password"
        label="New password"
        autoComplete="new-password"
        minLength={6}
        maxLength={1024}
      />
      <PasswordField id="confirmPassword" label="Confirm new password" autoComplete="new-password" />
      {error && <p className="text-sm text-danger">{error}</p>}
      <SubmitButton pending={pending}>Update password</SubmitButton>
      {pending && <WorkingOverlay label="Updating password" />}
    </form>
  );
}
