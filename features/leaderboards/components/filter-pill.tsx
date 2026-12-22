"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { leaderboardHref } from "../board-href";
import type { LeaderboardQuery } from "../types";

const styles = {
  segment: {
    base: "gap-1.5 px-4",
    on: "bg-surface-high font-semibold text-accent",
    off: "text-muted hover:text-foreground",
  },
  chip: {
    base: "shrink-0 border px-3 tabular-nums focus-visible:-outline-offset-2",
    on: "border-accent/50 bg-accent/10 font-semibold text-accent",
    off: "border-border bg-surface-low text-muted hover:bg-surface-high",
  },
};

export function FilterPill({
  query,
  active,
  variant,
  children,
}: {
  query: LeaderboardQuery;
  active: boolean;
  variant: keyof typeof styles;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const style = styles[variant];

  useLayoutEffect(() => {
    const pill = ref.current;
    if (!active || !pill?.parentElement) return;
    // scrollIntoView could also scroll the page, so move only the row.
    const row = pill.parentElement;
    row.scrollLeft = pill.offsetLeft - (row.clientWidth - pill.offsetWidth) / 2;
  }, [active]);

  return (
    <Link
      ref={ref}
      href={leaderboardHref(query)}
      scroll={false}
      onNavigate={(event) => {
        if (active) event.preventDefault();
      }}
      className={`flex min-h-11 items-center justify-center rounded-lg text-sm transition-colors ${style.base} ${active ? style.on : style.off}`}
    >
      {children}
    </Link>
  );
}
