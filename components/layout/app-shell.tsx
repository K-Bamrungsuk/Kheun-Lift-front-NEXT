import { LogLiftButton } from "@/features/lifts/components/log-lift-button";
import { LogLiftPanel } from "@/features/lifts/components/log-lift-panel";
import type { User } from "@/features/users/types";
import { AppHeader } from "./app-header";
import { DesktopNav, MobileNav } from "./app-navigation";
import { UserMenu } from "./user-menu";

export function AppShell({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader href="/dashboard">
        <DesktopNav />
        <div className="ml-auto flex items-center gap-3">
          <LogLiftButton className="max-md:hidden" />
          <UserMenu profileImage={user.profileImage} links={[{ name: "Profile", href: "/profile" }]} />
        </div>
      </AppHeader>
      {/* On mobile, the bottom padding leaves room for MobileNav */}
      <main className="mx-auto max-w-xl space-y-6 px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-6 md:max-w-6xl md:px-8 md:pb-12 md:pt-10 xl:max-w-400">
        {children}
      </main>
      <MobileNav logLift={<LogLiftPanel />} />
    </div>
  );
}
