"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/icon";

export function AdminNav({
  links,
}: {
  links: readonly { name: string; href: string; icon: React.ComponentProps<typeof Icon>["name"] }[];
}) {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-1">
      {links.map(({ name, href, icon }) => {
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors ${active ? "bg-accent/10 text-accent" : "text-muted hover:bg-surface-high hover:text-foreground"}`}
          >
            <Icon name={icon} />
            {name}
          </Link>
        );
      })}
    </nav>
  );
}
