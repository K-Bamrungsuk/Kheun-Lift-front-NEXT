import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent transition-colors hover:text-foreground"
    >
      {children}
      <Icon name="arrowRight" className="size-4 shrink-0" />
    </Link>
  );
}
