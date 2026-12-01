import { Suspense } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { getMe } from "@/features/user/api-server";
import { CompleteProfileNotice } from "@/features/user/components/complete-profile-notice";
import { isProfileComplete } from "@/features/user/is-profile-complete";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // cookies() must sit inside Suspense when cacheComponents is on.
  return (
    <Suspense>
      <SignedInShell>{children}</SignedInShell>
    </Suspense>
  );
}

async function SignedInShell({ children }: { children: React.ReactNode }) {
  const user = await getMe();
  return (
    <AppShell user={user}>
      {!isProfileComplete(user) && <CompleteProfileNotice />}
      {children}
    </AppShell>
  );
}
