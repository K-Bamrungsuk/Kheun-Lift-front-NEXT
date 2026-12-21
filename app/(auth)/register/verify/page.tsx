import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { VerifyRegistrationForm } from "@/features/auth/forms/verify-registration-form";

export const metadata: Metadata = { title: "Verify email | Kheun Lift" };

export default async function VerifyRegistrationPage({
  searchParams,
}: PageProps<"/register/verify">) {
  const { email } = await searchParams;
  if (typeof email !== "string" || !email) redirect("/register");

  return (
    <>
      <h1 className="text-3xl font-black">Verify your email</h1>
      <p className="mt-2 text-sm text-muted">
        If this email is not registered yet, a 6-digit code is on its way. It expires in 10 minutes.
      </p>
      <VerifyRegistrationForm email={email} />
      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-accent hover:underline">
          Log in
        </Link>{" "}
        or{" "}
        <Link href="/forgot-password" className="font-semibold text-accent hover:underline">
          reset your password
        </Link>
        .
      </p>
    </>
  );
}
