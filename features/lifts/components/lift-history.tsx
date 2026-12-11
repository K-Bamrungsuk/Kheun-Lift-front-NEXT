import { ModalButton } from "@/components/ui/modal";
import { formatLiftDate } from "../format-lift-date";
import type { LiftRecord } from "../types";
import { LiftDetail } from "./lift-detail";
import { LiftStatusBadge } from "./lift-status-badge";
import { LiftValue } from "./lift-value";

export function LiftHistory({
  lifts,
  isOwner,
  empty = "No lifts yet. Log your first one.",
}: {
  lifts: LiftRecord[];
  isOwner: boolean;
  empty?: string;
}) {
  return (
    <section
      id="recent-activity"
      aria-labelledby="activity-title"
      className="space-y-3"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id="activity-title"
          className="text-xs font-semibold uppercase tracking-widest text-muted"
        >
          Lift ledger
        </h2>
        <span className="text-xs text-muted tabular-nums">
          {lifts.length} {lifts.length === 1 ? "entry" : "entries"}
        </span>
      </div>
      {lifts.length === 0 ? (
        <p className="rounded-xl bg-surface p-5 text-sm text-muted">{empty}</p>
      ) : (
        <div className="grid gap-2">
          {lifts.map((lift) => (
            <LiftRow key={lift.id} lift={lift} isOwner={isOwner} />
          ))}
        </div>
      )}
    </section>
  );
}

function LiftRow({ lift, isOwner }: { lift: LiftRecord; isOwner: boolean }) {
  return (
    <ModalButton
      label={`${lift.exercise.name}, ${lift.weight} kg × ${lift.reps}, ${lift.status}`}
      labelledBy="lift-title"
      wide
      className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl bg-surface p-4 text-left transition-colors hover:bg-surface-high md:p-5"
      trigger={
        <>
          <span>
            <span className="block font-semibold">
              {lift.exercise.name}
            </span>
            <span className="mt-1 block text-xl">
              <LiftValue lift={lift} />
            </span>
          </span>
          <span className="flex flex-col items-end gap-2">
            <LiftStatusBadge status={lift.status} />
            <time
              dateTime={lift.createdAt}
              className="text-[10px] text-muted"
            >
              {formatLiftDate(lift.createdAt)}
            </time>
          </span>
        </>
      }
    >
      <LiftDetail lift={lift} isOwner={isOwner} />
    </ModalButton>
  );
}
