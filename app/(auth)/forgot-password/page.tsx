import type { Metadata } from "next";
import { AccountSwitchLink } from "@/features/auth/components/account-switch-link";
import { ForgotPasswordForm } from "@/features/auth/forms/forgot-password-form";

export const metadata: Metadata = { title: "Forgot password | Kheun Lift" };

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-3xl font-black">Forgot your password?</h1>
      <p className="mt-2 text-sm text-muted">
        Enter your email and we&apos;ll send you a 6-digit code.
      </p>
      <ForgotPasswordForm />
      <AccountSwitchLink
        question="Remembered it?"
        label="Back to log in"
        href="/login"
      />
    </>
  );
}
