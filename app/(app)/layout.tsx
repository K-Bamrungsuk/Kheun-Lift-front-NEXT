import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AppShell } from "@/components/layout/app-shell";
import { Skeleton } from "@/components/ui/skeleton";
import { getMe } from "@/features/users/api-server";
import { CompleteProfileNotice } from "@/features/users/components/complete-profile-notice";
import { isProfileComplete } from "@/features/users/is-profile-complete";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // cookies() must sit inside Suspense when cacheComponents is on.
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <SignedInShell>
        {children}
      </SignedInShell>
    </Suspense>
  );
}

function ShellSkeleton() {
  return (
    <div className="min-h-dvh bg-background">
      <div className="h-16 md:h-20 border-b border-border/60 bg-surface-low/95" />
      <div className="mx-auto max-w-xl px-4 pt-6 md:max-w-6xl md:px-8 md:pt-10 xl:max-w-400">
        <Skeleton className="h-80" />
      </div>
    </div>
  );
}

async function SignedInShell({ children }: { children: React.ReactNode }) {
  const user = await getMe();
  if (user.role === "admin") redirect("/admin");
  return (
    <AppShell user={user}>
      {!isProfileComplete(user) && <CompleteProfileNotice />}
      {children}
    </AppShell>
  );
}
