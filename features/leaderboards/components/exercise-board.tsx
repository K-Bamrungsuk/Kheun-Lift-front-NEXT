import type { Exercise } from "@/features/lifts/types";
import type { LeaderboardEntry, Standing } from "../types";
import { PagedLeaderboardTable } from "./paged-leaderboard-table";

export function ExerciseBoard({
  entries,
  standing,
  exercise,
  gender,
  weightClass,
  meId,
}: {
  entries: LeaderboardEntry[];
  standing: Standing;
  exercise: Exercise;
  gender: string;
  weightClass?: string;
  meId: number;
}) {
  return (
    <div className="space-y-5">
      <PagedLeaderboardTable
        key={`${gender}-${weightClass}`}
        initialEntries={entries}
        total={standing.total}
        exerciseId={exercise.id}
        gender={gender}
        weightClassId={weightClass}
        meId={meId}
      />
      {entries.length === 0 && (
        <p className="text-center text-sm text-muted">No verified lifts yet</p>
      )}
    </div>
  );
}
