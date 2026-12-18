import { SectionHeader } from "@/components/ui/section-header";
import { LiftRow } from "@/features/lifts/components/lift-row";
import type { Lift } from "@/features/lifts/types";
import { ArrowLink } from "./arrow-link";

export function RecentLifts({ lifts }: { lifts: Lift[] }) {
  return (
    <section aria-labelledby="recent-lifts-title">
      <SectionHeader id="recent-lifts-title" title="Recent lifts">
        <ArrowLink href="/profile#lift-ledger">All lifts</ArrowLink>
      </SectionHeader>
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
