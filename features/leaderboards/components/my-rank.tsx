import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { LiftDetail } from "@/features/lifts/components/lift-detail";
import { LiftValue } from "@/features/lifts/components/lift-value";
import type { Standing } from "../types";
import { RankBadge } from "./rank-badge";

export function MyRank({
  standing: { me, total },
  isOwnBoard,
  podiumWeight,
}: {
  standing: Standing;
  isOwnBoard: boolean;
  podiumWeight?: number;
}) {
  if (!me) return isOwnBoard ? <NotRanked /> : null;
  const gap = Number(((podiumWeight ?? 0) - me.weight).toFixed(1));

  return (
    <div className="flex min-h-17 items-center rounded-xl border border-transparent bg-accent/10 px-3 md:px-5">
      <span className="min-w-17 md:min-w-21">
        <RankBadge rank={me.rank} />
      </span>
      <div>
        <p className="text-sm">
          <Link href="/profile" className="py-3 font-medium text-accent hover:underline">
            You
          </Link>
          <span className="ml-2 text-muted">of {total}</span>
        </p>
        {gap > 0 && <p className="text-xs text-muted">{gap} kg to podium</p>}
      </div>
      <ModalButton
        label={`Your best lift, ${me.weight} kg for ${me.reps} reps`}
        wide
        className="ml-auto flex min-h-11 w-34 items-center justify-between gap-1.5 rounded-full border border-border bg-surface-low px-3 transition-colors hover:border-accent/60 hover:bg-surface-high"
        trigger={
          <>
            <Icon name="play" className="size-3.5 text-accent" />
            <LiftValue lift={me} />
          </>
        }
      >
        <LiftDetail lift={me} isOwner />
      </ModalButton>
    </div>
  );
}

function NotRanked() {
  return (
    <p className="rounded-xl bg-accent/10 px-3 py-4 text-sm text-muted md:px-5">
      <span className="mr-2 font-medium text-accent">Not ranked yet</span>
      Log a lift with a video. Once it&apos;s verified, you&apos;re on the board.
    </p>
  );
}
