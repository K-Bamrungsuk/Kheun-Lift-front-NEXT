import type { Exercise } from "@/features/lifts/types";
import type { LeaderboardEntry, Standing } from "../types";
import { MyRank } from "./my-rank";
import { PagedLeaderboardTable } from "./paged-leaderboard-table";
import { Podium } from "./podium";

export function ExerciseBoard({
  entries,
  standing,
  exercise,
  gender,
  weightClass,
  meId,
  isOwnBoard,
  filters,
}: {
  entries: LeaderboardEntry[];
  standing: Standing;
  exercise: Exercise;
  gender: string;
  weightClass?: string;
  meId: number;
  isOwnBoard: boolean;
  filters: React.ReactNode;
}) {
  return (
    <div className="space-y-5">
      {filters}
      <MyRank standing={standing} isOwnBoard={isOwnBoard} podiumWeight={entries[2]?.weight} />
      {entries.length === 0 ? (
        <>
          <Podium entries={entries} meId={meId} />
          <p className="text-center text-sm text-muted">No verified lifts yet</p>
        </>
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
