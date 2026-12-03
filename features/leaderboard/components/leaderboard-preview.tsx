import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { ExerciseImage } from "@/features/lifts/components/exercise-image";
import { LiftValue } from "@/features/lifts/components/lift-value";
import type { RandomLeaderboard } from "../types";
import { RankBadge } from "./rank-badge";

export function LeaderboardPreview({ leaderboard }: { leaderboard: RandomLeaderboard | null }) {
  const board = leaderboard?.leaderboards;
  return (
    <section
      aria-labelledby="leaderboard-title"
      className="rounded-xl bg-surface p-5"
    >
      <p className="text-[10px] uppercase tracking-widest text-accent">
        The leaderboard
      </p>
      <div className="mt-2 flex items-center justify-between gap-3">
        <h2 id="leaderboard-title" className="text-lg font-semibold">
          {board ? board[0].exercise.name : "No rankings yet"}
        </h2>
        <Link
          href="/leaderboard"
          className="-my-2 inline-flex items-center gap-1 py-2 text-xs text-accent transition-colors hover:text-foreground"
        >
          View all
          <Icon name="arrowRight" className="size-3.5" />
        </Link>
      </div>
      {board ? (
        <>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              ["Gender", board[0].weightClass.gender],
              ["Class", board[0].weightClass.name],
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
          <ExerciseImage name={board[0].exercise.name} className="mt-4 rounded-lg" />
          <ol className="mt-2 divide-y divide-border">
            {board.slice(0, 3).map((entry) => (
              <li key={entry.id} className="flex items-center gap-3 py-3.5">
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
        </>
      ) : (
        <p className="mt-4 text-sm text-muted">No verified lifts yet.</p>
      )}
    </section>
  );
}
