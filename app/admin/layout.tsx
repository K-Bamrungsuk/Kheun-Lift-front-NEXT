import { Suspense } from "react";
import Link from "next/link";
import { UserMenu } from "@/components/layout/user-menu";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminNav } from "@/features/admin/components/admin-nav";
import { getMe } from "@/features/users/api-server";

const links = [
  { name: "Lift Queue", href: "/admin", icon: "dumbbell", className: "md:hidden" },
  { name: "Lifters", href: "/admin/users", icon: "users", className: "md:hidden" },
] as const;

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
          <div className="ml-6 max-md:hidden">
            {/* usePathname suspends on /admin/users/[id] under cacheComponents */}
            <Suspense>
              <AdminNav links={links} />
            </Suspense>
          </div>
          <div className="ml-auto">
            <Suspense fallback={<Skeleton className="size-11 rounded-full" />}>
              <Account />
            </Suspense>
          </div>
        </div>
      </header>
      <main className="px-4 pb-12 pt-6 md:px-8 md:pt-10 xl:mx-auto xl:max-w-400">
        {children}
      </main>
    </div>
  );
}

async function Account() {
  const me = await getMe();
  return (
    <UserMenu
      profileImage={me.profileImage}
      links={[{ name: "Profile", href: "/admin/profile" }, ...links]}
    />
  );
}
