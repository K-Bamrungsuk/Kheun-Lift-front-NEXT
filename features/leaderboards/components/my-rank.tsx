import Link from "next/link";
import type { Standing } from "../types";
import { LiftButton } from "./lift-button";
import { RankBadge } from "./rank-badge";

const row =
  "flex min-h-17 items-center rounded-xl border border-transparent bg-accent/10 px-3 md:px-5";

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
    <div className={row}>
      <span className="min-w-17 md:min-w-21">
        <RankBadge rank={me.rank} />
      </span>
      <div className="mr-3">
        <p className="text-sm">
          <Link href="/profile" className="py-3 font-display text-base text-accent hover:underline">
            You
          </Link>
          <span className="ml-2 text-muted">of {total}</span>
        </p>
        {gap > 0 && <p className="text-xs text-muted">{gap} kg to podium</p>}
        {me.rank === 1 && <p className="font-display text-sm text-accent">None stand above you</p>}
      </div>
      <LiftButton lift={me} isOwner />
    </div>
  );
}

function NotRanked() {
  return (
    <div className={row}>
      <p className="text-sm text-muted">
        <span className="mr-2 font-medium text-accent">Not ranked yet</span>
        Log a lift with a video. Once it&apos;s verified, you&apos;re on the board.
      </p>
    </div>
  );
}
