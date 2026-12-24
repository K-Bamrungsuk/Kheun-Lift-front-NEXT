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
      <header className="sticky top-0 z-40 border-b border-border/60 bg-surface-low/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="flex min-h-16 items-center gap-3 px-4 md:min-h-20 lg:gap-6 xl:mx-auto xl:max-w-400 xl:px-8">
          <Link
            href="/dashboard"
            className="flex min-h-11 shrink-0 items-center gap-3"
            aria-label="Kheun Lift home"
          >
            <Image src={logo} alt="" className="size-11 rounded-xl" />
            <span className="font-display text-3xl leading-none md:text-xl lg:text-3xl">
              <span className="text-accent">KHEUN</span> LIFT
            </span>
          </Link>
          <DesktopNav />
          <div className="ml-auto flex items-center gap-3">
            <LogLiftButton className="max-md:hidden" />
            <UserMenu profileImage={user.profileImage} links={[{ name: "Profile", href: "/profile" }]} />
          </div>
        </div>
      </header>
      {/* On mobile, the bottom padding leaves room for MobileNav */}
      <main className="mx-auto max-w-xl space-y-6 px-4 pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-6 md:max-w-6xl md:px-8 md:pb-12 md:pt-10 xl:max-w-400">
        {children}
      </main>
      <MobileNav logLift={<LogLiftPanel />} />
    </div>
  );
}
