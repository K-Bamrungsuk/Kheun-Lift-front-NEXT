"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";

const styles = {
  segment: {
    base: "gap-1.5 px-4",
    on: "bg-surface-high font-semibold text-accent",
    off: "text-muted hover:text-foreground",
  },
  chip: {
    base: "shrink-0 border px-3 tabular-nums focus-visible:-outline-offset-2!",
    on: "border-accent/50 bg-accent/10 font-semibold text-accent",
    off: "border-border bg-surface-low text-muted hover:bg-surface-high",
  },
};

export function FilterPill({
  href,
  active,
  variant,
  replace,
  onNavigate,
  children,
}: {
  href: string;
  active: boolean;
  variant: keyof typeof styles;
  replace?: boolean;
  onNavigate?: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const style = styles[variant];

  useLayoutEffect(() => {
    const pill = ref.current;
    if (!active || !pill?.parentElement) return;
    const row = pill.parentElement;
    row.scrollLeft = pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2;
  }, [active]);

  return (
    <Link
      ref={ref}
      href={href}
      replace={replace}
      scroll={false}
      onNavigate={(event) => {
        if (active) event.preventDefault();
        else onNavigate?.();
      }}
      className={`flex min-h-11 items-center justify-center rounded-lg text-sm transition-colors ${style.base} ${active ? style.on : style.off}`}
    >
      {children}
    </Link>
  );
}
