import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export function ArrowLink({
  href,
  back = false,
  children,
}: {
  href: string;
  back?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent transition-colors hover:text-foreground ${back ? "w-fit flex-row-reverse" : ""}`}
    >
      {children}
      <Icon name="arrowRight" className={`size-4 shrink-0 ${back ? "rotate-180" : ""}`} />
    </Link>
  );
}
