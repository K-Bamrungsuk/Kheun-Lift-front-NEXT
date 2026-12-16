import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { formatLiftDateTime } from "../format-lift-date";
import type { Lift } from "../types";
import { LiftDetail } from "./lift-detail";
import { LiftStatusBadge } from "./lift-status-badge";
import { LiftValue } from "./lift-value";

export function LiftRow({ lift, isOwner }: { lift: Lift; isOwner: boolean }) {
  // min-h-21 matches StandingRow's height so the two dashboard lists line up
  return (
    <ModalButton
      label={`${lift.exercise.name}, ${lift.weight} kg × ${lift.reps}, ${lift.status}`}
      labelledBy="lift-title"
      wide
      className="grid min-h-21 w-full grid-cols-[1fr_auto] content-center items-center gap-x-3 gap-y-0.5 rounded-xl bg-surface p-4 text-left transition-colors hover:bg-surface-high"
      trigger={
        <>
          <span className="font-semibold">
            <span className="font-display text-lg font-normal">{lift.exercise.name}</span>{" "}
            <span className="font-normal text-muted">·</span> <LiftValue lift={lift} />
          </span>
          <span className="row-span-2">
            <LiftStatusBadge status={lift.status} />
          </span>
          <span className="flex items-center gap-1.5 text-sm text-muted">
            <time dateTime={lift.createdAt}>{formatLiftDateTime(lift.createdAt)}</time>
            {lift.videoUrl && <Icon name="play" className="size-3" />}
          </span>
        </>
      }
    >
      <LiftDetail lift={lift} isOwner={isOwner} />
    </ModalButton>
  );
}
