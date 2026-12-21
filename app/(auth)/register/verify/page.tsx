import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { VerifyRegistrationForm } from "@/features/auth/forms/verify-registration-form";

export default function VerifyRegistrationPage({ searchParams }: PageProps<"/register/verify">) {
  return (
    <>
      <h1 className="text-3xl font-black">Verify your email</h1>
      <p className="mt-2 text-sm text-muted">
        Check your inbox for a 6-digit code. It expires in 10 minutes.
      </p>
      <Suspense>
        <EmailForm searchParams={searchParams} />
      </Suspense>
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

async function EmailForm({ searchParams }: Pick<PageProps<"/register/verify">, "searchParams">) {
  const { email } = await searchParams;
  if (typeof email !== "string" || !email) redirect("/register");
  return <VerifyRegistrationForm email={email} />;
}
