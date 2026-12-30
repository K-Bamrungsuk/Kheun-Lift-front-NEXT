"use client";

import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { register, verifyRegistration } from "../api";
import { OtpField } from "../components/otp-field";
import { ResendOtpButton } from "../components/resend-otp-button";
import { UserAgreement } from "../components/user-agreement";
import { useAuthSubmit } from "../use-auth-submit";
import { Field } from "@/components/ui/field";
import { ModalButton } from "@/components/ui/modal";
import { PasswordField } from "@/components/ui/password-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { WorkingOverlay } from "@/components/ui/working-overlay";

export function VerifyRegistrationForm({ email }: { email: string }) {
  const router = useRouter();
  const { error, setError, pending, run } = useAuthSubmit();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      email: String(form.get("email")),
      otp: String(form.get("otp")),
      password: String(form.get("password")),
      termsAccepted: form.has("termsAccepted"),
    };
    if (body.password !== form.get("confirmPassword")) return setError("Passwords do not match.");
    run(async () => {
      await verifyRegistration(body);
      toast.success("Account created");
      router.replace("/dashboard");
      router.refresh();
    });
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="mt-6 space-y-5">
      <Field id="email" label="Email" type="email" autoComplete="email" defaultValue={email} readOnly />
      <div>
        <OtpField />
        <ResendOtpButton
          send={register}
          sentMessage="If this email is not registered yet, a new OTP is on its way."
        />
      </div>
      <PasswordField
        id="password"
        label="Password"
        autoComplete="new-password"
        minLength={6}
        maxLength={1024}
      />
      <PasswordField id="confirmPassword" label="Confirm password" autoComplete="new-password" />
      <div className="flex items-start gap-3 text-sm text-muted">
        <input
          id="termsAccepted"
          name="termsAccepted"
          type="checkbox"
          required
          className="size-5 shrink-0 accent-accent"
        />
        <label htmlFor="termsAccepted">
          Please read and accept the{" "}
          <ModalButton
            label="User Agreement"
            wide
            className="font-semibold text-accent hover:underline"
            trigger="User Agreement"
          >
            <UserAgreement />
          </ModalButton>{" "}
          before creating an account.
        </label>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <SubmitButton pending={pending}>Create account</SubmitButton>
      {pending && <WorkingOverlay label="Creating account" />}
    </form>
  );
}
