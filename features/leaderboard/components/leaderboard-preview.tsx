import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { ExerciseImage } from "./exercise-image";
import { LiftValue } from "@/features/lifts/components/lift-value";
import type { RandomLeaderboard } from "../types";
import { RankBadge } from "./rank-badge";

export function LeaderboardPreview({ board }: { board: RandomLeaderboard }) {
  const first = board.leaderboards[0];
  const titleId = `board-${board.exerciseId}-title`;
  const params = new URLSearchParams({
    exercise: String(board.exerciseId),
    gender: first.weightClass.gender,
    weightClass: String(board.weightClassId),
  });
  return (
    <section
      aria-labelledby={titleId}
      className="h-full rounded-xl bg-surface p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 id={titleId} className="text-lg font-semibold">
          {first.exercise.name}
        </h3>
        <Link
          href={`/leaderboard?${params}`}
          className="-my-2 inline-flex items-center gap-1 py-2 text-xs text-accent transition-colors hover:text-foreground"
        >
          View all
          <span className="sr-only"> {first.exercise.name} leaderboard</span>
          <Icon name="arrowRight" className="size-3.5" />
        </Link>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {[
          ["Gender", first.weightClass.gender],
          ["Class", first.weightClass.name],
        ].map(([label, value]) => (
          <span
            key={label}
            className="flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-surface-low px-3 text-xs"
          >
            <span className="text-muted">{label}</span>
            <span className="font-semibold text-accent first-letter:uppercase">{value}</span>
          </span>
        ))}
      </div>
      <ExerciseImage name={first.exercise.name} className="mt-4 aspect-[16/10] rounded-lg" />
      <ol className="mt-2 divide-y divide-border">
        {board.leaderboards.map((entry) => (
          <li key={entry.id} className="flex items-center gap-3 py-2.5">
            <RankBadge rank={entry.rank} />
            <span className="flex min-w-0 flex-1 items-center gap-2 text-sm font-bold">
              <span className="truncate">{entry.user.username}</span>
              {entry.rank === 1 && (
                <Icon name="trophy" className="size-4 shrink-0 text-accent" />
              )}
            </span>
            <strong className="text-base font-bold">
              <LiftValue lift={entry} />
            </strong>
          </li>
        ))}
      </ol>
    </section>
  );
}
