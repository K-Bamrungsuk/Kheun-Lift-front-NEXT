import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { formatLiftDate } from "../format-lift-date";
import type { Lift } from "../types";
import { LiftDetail } from "./lift-detail";
import { LiftStatusBadge } from "./lift-status-badge";
import { LiftValue } from "./lift-value";
import { WeightClassBadge } from "./weight-class-badge";

export function LiftRow({ lift, isOwner }: { lift: Lift; isOwner: boolean }) {
  return (
    <ModalButton
      label={`${lift.exercise.name}, ${lift.weight} kg × ${lift.reps}, ${lift.status}`}
      wide
      className="grid w-full grid-cols-[1fr_auto] items-center gap-x-3 gap-y-0.5 rounded-xl bg-surface p-4 text-left transition-colors hover:bg-surface-high"
      trigger={
        <>
          <span className="flex items-center gap-2 text-2xl leading-7">
            <LiftValue lift={lift} />
            {lift.videoUrl && <Icon name="play" className="size-3 text-muted" />}
          </span>
          <span className="justify-self-end">
            <LiftStatusBadge status={lift.status} />
          </span>
          <span className="font-display text-base leading-5 text-muted">{lift.exercise.name}</span>
          <time dateTime={lift.createdAt} className="justify-self-end text-xs tabular-nums text-muted">
            {formatLiftDate(lift.createdAt)}
          </time>
          <span className="col-span-2 mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
            <WeightClassBadge name={lift.weightClass.name} />
            {lift.retiredAt && (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-warning/40 bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
                <Icon name="leaderboard" className="size-3.5" />
                Off leaderboard
              </span>
            )}
          </span>
        </>
      }
    >
      <LiftDetail lift={lift} isOwner={isOwner} />
    </ModalButton>
  );
}
