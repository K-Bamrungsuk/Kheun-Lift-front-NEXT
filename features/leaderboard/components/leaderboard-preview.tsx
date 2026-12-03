import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { ExerciseImage } from "@/features/lifts/components/exercise-image";
import { LiftValue } from "@/features/lifts/components/lift-value";
import type { RandomLeaderboard } from "../types";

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
          <ExerciseImage name={board[0].exercise.name} className="mt-4 rounded-lg" />
          <p className="mt-3 text-xs text-muted">
            {board[0].weightClass.name}
          </p>
          <ol className="mt-4 divide-y divide-border">
            {board.slice(0, 3).map((entry) => (
              <li key={entry.id} className="flex items-center gap-3 py-4">
                <span className="w-5 shrink-0 text-sm text-accent">
                  {String(entry.rank).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm">
                  {entry.user.username}
                </span>
                <strong className="text-sm font-medium">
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
