import { Icon } from "@/components/ui/icon";
import type { Exercise } from "@/features/lifts/types";
import type { WeightClass } from "@/features/users/types";
import type { LeaderboardEntry, Standing } from "../types";
import { LeaderboardFilters } from "./leaderboard-filters";
import { MyRank } from "./my-rank";
import { PagedLeaderboardTable } from "./paged-leaderboard-table";

export function ExerciseBoard({
  entries,
  standing,
  exercise,
  gender,
  classes,
  weightClass,
  classLabel,
  meId,
  isOwnBoard,
}: {
  entries: LeaderboardEntry[];
  standing: Standing;
  exercise: Exercise;
  gender: string;
  classes: WeightClass[];
  weightClass?: string;
  classLabel?: string;
  meId: number;
  isOwnBoard: boolean;
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <LeaderboardFilters
          exerciseId={exercise.id}
          gender={gender}
          classes={classes}
          weightClass={weightClass}
          classLabel={classLabel}
        />
        {standing.total > 0 && (
          <p className="ml-auto flex items-center gap-1.5 text-sm text-muted">
            <Icon name="users" className="size-5 text-accent" />
            <span>
              <span className="font-semibold tabular-nums text-accent">
                {standing.total}
              </span>{" "}
              {standing.total === 1 ? "lifter" : "lifters"}
            </span>
          </p>
        )}
      </div>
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
          caption={`${exercise.name} rankings, ${gender} ${classLabel}`}
        />
      )}
    </div>
  );
}
