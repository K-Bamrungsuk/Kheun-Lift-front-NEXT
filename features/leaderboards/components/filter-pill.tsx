"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { useCloseModal } from "@/hooks/use-close-modal";

type Query = {
  exercise?: string | number;
  gender?: string;
  weightClass?: string | number;
};

function href(query: Query) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) params.set(key, String(value));
  }
  return `/leaderboard?${params}`;
}

const styles = {
  segment: {
    base: "flex items-center justify-center rounded-lg px-2 text-center leading-tight",
    on: "bg-surface-high font-semibold text-accent shadow-sm shadow-black/30",
    off: "text-muted hover:text-foreground",
  },
  chip: {
    base: "flex min-h-11 shrink-0 items-center justify-center rounded-lg border px-3 text-sm tabular-nums",
    on: "border-accent/25 bg-accent/10 text-accent",
    off: "border-border bg-surface text-muted hover:bg-surface-high",
  },
};

export function Pill({
  query,
  active,
  variant = "chip",
  children,
}: {
  query: Query;
  active: boolean;
  variant?: keyof typeof styles;
  children: React.ReactNode;
}) {
  const style = styles[variant];
  const close = useCloseModal();
  return (
    <Link
      href={href(query)}
      onNavigate={(event) => {
        if (!active) return;
        event.preventDefault();
        close();
      }}
      aria-current={active ? "true" : undefined}
      className={`${style.base} transition-colors ${active ? style.on : style.off}`}
    >
      {children}
    </Link>
  );
}

export function FilterPill({
  id,
  title,
  value,
  children,
}: {
  id: string;
  title: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <ModalButton
      label={`${title}: ${value}. Change`}
      labelledBy={id}
      className="flex h-11 items-center gap-2 rounded-xl border border-border bg-surface-low px-3 text-sm transition-colors hover:bg-surface-high"
      trigger={
        <>
          <span className="text-muted">{title}</span>
          <span className="font-semibold capitalize text-accent">{value}</span>
          <Icon name="chevronDown" className="size-4 text-muted" />
        </>
      }
    >
      <div className="space-y-4 px-5 pb-6 pt-5 md:px-7 md:pt-7">
        <h2 id={id} className="font-display text-2xl leading-7">
          {title}
        </h2>
        {children}
      </div>
    </ModalButton>
  );
}
