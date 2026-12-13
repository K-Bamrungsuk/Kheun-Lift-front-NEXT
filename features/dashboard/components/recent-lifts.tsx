import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { formatLiftDateTime } from "@/features/lifts/format-lift-date";
import type { Lift } from "@/features/lifts/types";
import { LiftDetail } from "@/features/lifts/components/lift-detail";
import { LiftStatusBadge } from "@/features/lifts/components/lift-status-badge";
import { LiftValue } from "@/features/lifts/components/lift-value";

export function RecentLifts({ lifts }: { lifts: Lift[] }) {
  return (
    <section aria-labelledby="recent-lifts-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="recent-lifts-title" className="text-xs font-semibold uppercase tracking-widest text-muted">
          Recent lifts
        </h2>
        <Link
          href="/profile#lift-ledger"
          className="flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent"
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
              <RecentLift lift={lift} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function RecentLift({ lift }: { lift: Lift }) {
  return (
    <ModalButton
      label={`${lift.exercise.name}, ${lift.weight} kg × ${lift.reps}, ${lift.status}`}
      labelledBy="lift-title"
      wide
      className="grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-0.5 rounded-xl bg-surface p-4 text-left transition-colors hover:bg-surface-high"
      trigger={
        <>
          <span className="text-sm font-semibold">
            {lift.exercise.name} <span className="font-normal text-muted">·</span>{" "}
            <LiftValue lift={lift} />
          </span>
          <LiftStatusBadge status={lift.status} />
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <time dateTime={lift.createdAt}>{formatLiftDateTime(lift.createdAt)}</time>
            {lift.videoUrl && <Icon name="play" className="size-3" />}
          </span>
        </>
      }
    >
      <LiftDetail lift={lift} isOwner />
    </ModalButton>
  );
}
