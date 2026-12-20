import { Suspense } from "react";
import type { Metadata } from "next";
import { AccountSwitchLink } from "@/features/auth/components/account-switch-link";
import { ResetPasswordForm } from "@/features/auth/forms/reset-password-form";

export const metadata: Metadata = { title: "Reset password | Kheun Lift" };

export default function ResetPasswordPage() {
  return (
    <>
      <h1 className="text-3xl font-black">Reset your password</h1>
      <p className="mt-2 text-sm text-muted">
        If the email has an account, a 6-digit code is on its way. It expires in 10 minutes.
      </p>
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
      <AccountSwitchLink
        question="Remembered it?"
        label="Back to log in"
        href="/login"
      />
    </>
  );
}
