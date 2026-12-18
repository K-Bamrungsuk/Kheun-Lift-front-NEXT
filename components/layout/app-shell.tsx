import Image from "next/image";
import Link from "next/link";
import logo from "@/app/icon.png";
import { LogLiftButton } from "@/features/lifts/components/log-lift-button";
import { LogLiftPanel } from "@/features/lifts/components/log-lift-panel";
import type { User } from "@/features/users/types";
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
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-surface-low/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 md:min-h-20 max-w-6xl items-center justify-between gap-4 px-4 md:px-8">
          <Link
            href="/dashboard"
            className="flex min-h-11 shrink-0 items-center gap-3"
            aria-label="Kheun Lift home"
          >
            <Image src={logo} alt="" className="size-11 rounded-xl" />
            <span>
              <span className="block text-xs font-semibold tracking-[0.2em] text-accent">
                KHEUN LIFT
              </span>
              <span className="mt-0.5 block text-sm text-muted md:hidden lg:block">
                Your strength. On record.
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex">
              <DesktopNav logLiftButton={<LogLiftButton className="ml-2" />} />
            </div>
            <UserMenu profileImage={user.profileImage} />
          </div>
        </div>
      </header>
      {/* On mobile, the bottom padding leaves room for MobileNav */}
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-xl space-y-6 px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-6 md:max-w-6xl md:px-8 md:pb-12 md:pt-10"
      >
        {children}
      </main>
      <MobileNav logLift={<LogLiftPanel />} />
    </div>
  );
}
