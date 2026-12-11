import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { formatLiftDateTime } from "../format-lift-date";
import type { LiftRecord } from "../types";
import { LiftDetail } from "./lift-detail";
import { LiftStatusBadge } from "./lift-status-badge";
import { LiftValue } from "./lift-value";

export function RecentLifts({ lifts }: { lifts: LiftRecord[] }) {
  return (
    <section aria-labelledby="recent-lifts-title" className="rounded-[20px] bg-surface p-5 lg:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="recent-lifts-title" className="font-semibold">
          Recent lifts
        </h2>
        <Link
          href="/profile#recent-activity"
          className="flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent"
        >
          All lifts
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>
      {lifts.length === 0 ? (
        <p className="mt-2 text-sm text-muted">No lifts yet. Log your first one.</p>
      ) : (
        <ul className="mt-1 divide-y divide-border">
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

function RecentLift({ lift }: { lift: LiftRecord }) {
  return (
    <ModalButton
      label={`${lift.exercise.name}, ${lift.weight} kg × ${lift.reps}, ${lift.status}`}
      labelledBy="lift-title"
      wide
      className="group grid min-h-16 w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-0.5 py-3 text-left"
      trigger={
        <>
          <span className="text-sm font-semibold group-hover:text-accent">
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
