import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { LogoutButton } from "@/features/auth/components/logout-button";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-surface-low/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="flex min-h-16 items-center gap-3 px-4 md:px-8 xl:mx-auto xl:max-w-400">
          <Link href="/admin" className="flex min-h-11 shrink-0 items-center gap-3">
            <span className="grid size-9 place-items-center rounded-lg border border-border bg-surface-high text-accent">
              <Icon name="shieldCheck" />
            </span>
            <span className="font-display text-2xl leading-none max-sm:hidden">
              <span className="text-accent">KHEUN</span> LIFT
            </span>
            <span className="rounded border border-accent/40 bg-accent/10 px-2 py-0.5 text-xs font-semibold tracking-widest text-accent">
              ADMIN
            </span>
          </Link>
          <nav className="ml-6 max-md:hidden">
            <Link
              href="/admin"
              className="flex min-h-11 items-center text-sm font-semibold text-accent underline decoration-2 underline-offset-8"
            >
              Lift Queue
            </Link>
          </nav>
          <div className="ml-auto">
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="px-4 pb-12 pt-6 md:px-8 md:pt-10 xl:mx-auto xl:max-w-400">
        {children}
      </main>
    </div>
  );
}
