import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { LiftRow } from "@/features/lifts/components/lift-ledger";
import type { Lift } from "@/features/lifts/types";

export function RecentLifts({ lifts }: { lifts: Lift[] }) {
  return (
    <section aria-labelledby="recent-lifts-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="recent-lifts-title" className="text-xs font-semibold uppercase tracking-widest text-muted">
          Recent lifts
        </h2>
        <Link
          href="/profile#lift-ledger"
          className="flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent transition-colors hover:text-foreground"
        >
          All lifts
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>
      {lifts.length === 0 ? (
        <p className="mt-1 rounded-xl bg-surface p-5 text-sm text-muted">No lifts yet. Log your first one.</p>
      ) : (
        <ul className="mt-1 grid gap-2">
          {lifts.map((lift) => (
            <li key={lift.id}>
              <LiftRow lift={lift} isOwner />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
