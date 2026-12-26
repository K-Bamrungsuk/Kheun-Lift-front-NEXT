import { ModalButton } from "@/components/ui/modal";
import { LiftDetail } from "@/features/lifts/components/lift-detail";
import { LiftValue } from "@/features/lifts/components/lift-value";
import type { LeaderboardEntry } from "../types";

export function LiftButton({ lift, isOwner }: { lift: LeaderboardEntry; isOwner: boolean }) {
  return (
    <ModalButton
      label={`${lift.weight} kg for ${lift.reps} reps by ${lift.user.username}`}
      wide
      className="ml-auto flex min-h-11 w-36 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-low transition-colors hover:border-accent/60 hover:bg-surface-high"
      trigger={
        <span className="whitespace-nowrap font-display text-xl">
          <LiftValue lift={lift} />
          <span className="ml-1 text-xs text-muted">{lift.reps === 1 ? "rep" : "reps"}</span>
        </span>
      }
    >
      <LiftDetail lift={lift} isOwner={isOwner} />
    </ModalButton>
  );
}
