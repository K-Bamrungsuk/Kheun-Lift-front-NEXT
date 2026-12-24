import Image from "next/image";
import Link from "next/link";
import logo from "@/app/icon.png";

export function AppHeader({
  href,
  badge,
  children,
}: {
  href: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-surface-low/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
      <div className="flex min-h-16 items-center gap-3 px-4 md:min-h-20 lg:gap-6 xl:mx-auto xl:max-w-400 xl:px-8">
        <Link
          href={href}
          className="flex min-h-11 shrink-0 items-center gap-3"
          aria-label="Kheun Lift home"
        >
          <Image src={logo} alt="" className="size-11 rounded-xl" />
          <span className="font-display text-3xl leading-none md:text-xl lg:text-3xl">
            <span className="text-accent">KHEUN</span> LIFT
          </span>
          {badge}
        </Link>
        {children}
      </div>
    </header>
  );
}
