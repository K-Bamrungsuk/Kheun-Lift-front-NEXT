"use client";

import { useRouter } from "next/navigation";
import { forgotPassword, register } from "../api";
import { useAuthSubmit } from "../use-auth-submit";
import { Field } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { WorkingOverlay } from "@/components/ui/working-overlay";

const flows = {
  register: { sendOtp: register, nextPath: "/register/verify" },
  reset: { sendOtp: forgotPassword, nextPath: "/reset-password" },
};

export function SendOtpForm({ flow }: { flow: "register" | "reset" }) {
  const router = useRouter();
  const { error, pending, run } = useAuthSubmit();
  const { sendOtp, nextPath } = flows[flow];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    run(async () => {
      await sendOtp(email);
      router.push(`${nextPath}?email=${encodeURIComponent(email)}`);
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
