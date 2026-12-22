import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { LiftDetail } from "@/features/lifts/components/lift-detail";
import { LiftValue } from "@/features/lifts/components/lift-value";
import type { LeaderboardEntry } from "../types";

export function LiftButton({ lift, isOwner }: { lift: LeaderboardEntry; isOwner: boolean }) {
  return (
    <ModalButton
      label={`${lift.weight} kg for ${lift.reps} reps by ${lift.user.username}`}
      wide
      className="ml-auto flex min-h-11 w-34 items-center justify-between gap-1.5 rounded-full border border-border bg-surface-low px-3 transition-colors hover:border-accent/60 hover:bg-surface-high"
      trigger={
        <>
          <Icon name="play" className="size-3.5 text-accent" />
          <LiftValue lift={lift} />
        </>
      }
    >
      <LiftDetail lift={lift} isOwner={isOwner} />
    </ModalButton>
  );
}
