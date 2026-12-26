import { AuthPageLink } from "@/features/auth/components/auth-page-link";
import { SendOtpForm } from "@/features/auth/forms/send-otp-form";

export default function RegisterPage() {
  return (
    <>
      <h1 className="text-3xl font-black">Create an account</h1>
      <p className="mt-2 text-sm text-muted">
        Enter your email and we&apos;ll send you a 6-digit OTP.
      </p>
      <SendOtpForm flow="register" />
      <AuthPageLink
        question="Already a member?"
        label="Log in"
        href="/login"
      />
    </>
  );
}
