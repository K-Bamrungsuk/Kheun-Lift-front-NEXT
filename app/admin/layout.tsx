import { Suspense } from "react";
import { AppHeader } from "@/components/layout/app-header";
import { UserMenu } from "@/components/layout/user-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminNav } from "@/features/admin/components/admin-nav";
import { getMe } from "@/features/users/api-server";

const links = [
  { name: "Lift Queue", href: "/admin", icon: "dumbbell", className: "md:hidden" },
  { name: "Lifters", href: "/admin/users", icon: "users", className: "md:hidden" },
  { name: "AI Logs", href: "/admin/ai-logs", icon: "eye", className: "md:hidden" },
] as const;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader
        href="/admin"
        badge={
          <span className="rounded border border-accent/40 bg-accent/10 px-2 py-0.5 text-xs font-semibold tracking-widest text-accent max-sm:hidden">
            ADMIN
          </span>
        }
      >
        <div className="max-md:hidden">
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
      </AppHeader>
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
