import type { Exercise } from "@/features/lifts/types";
import type { LeaderboardEntry, Standing } from "../types";
import { MyRank } from "./my-rank";
import { PagedLeaderboardTable } from "./paged-leaderboard-table";

export function ExerciseBoard({
  entries,
  standing,
  exercise,
  gender,
  weightClass,
  meId,
  isOwnBoard,
}: {
  entries: LeaderboardEntry[];
  standing: Standing;
  exercise: Exercise;
  gender: string;
  weightClass?: string;
  meId: number;
  isOwnBoard: boolean;
}) {
  return (
    <div className="space-y-5">
      <MyRank standing={standing} isOwnBoard={isOwnBoard} />
      {entries.length === 0 ? (
        <p className="rounded-xl bg-surface p-5 text-sm text-muted">
          No verified lifts yet for this exercise and class.
        </p>
      ) : (
        <PagedLeaderboardTable
          key={`${gender}-${weightClass}`}
          initialEntries={entries}
          total={standing.total}
          exerciseId={exercise.id}
          gender={gender}
          weightClassId={weightClass}
          meId={meId}
        />
      )}
    </div>
  );
}
