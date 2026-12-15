import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";
import { ExerciseSwitcher } from "@/features/leaderboards/components/exercise-switcher";
import { LeaderboardFilters } from "@/features/leaderboards/components/leaderboard-filters";
import { MyRank } from "@/features/leaderboards/components/my-rank";
import { PagedLeaderboardTable } from "@/features/leaderboards/components/paged-leaderboard-table";
import { loadLeaderboard } from "@/features/leaderboards/load-leaderboard";
import type { LeaderboardEntry, Standing } from "@/features/leaderboards/types";
import type { Exercise } from "@/features/lifts/types";
import { getMe } from "@/features/users/api-server";
import type { WeightClass } from "@/features/users/types";

export const metadata: Metadata = { title: "Leaderboard | Kheun Lift" };

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function LeaderboardPage({
  searchParams,
}: PageProps<"/leaderboard">) {
  const [params, me] = await Promise.all([searchParams, getMe()]);
  const { exercises, exercise, gender, classes, weightClass, boards } =
    await loadLeaderboard(
      {
        exercise: first(params.exercise),
        gender: first(params.gender),
        weightClass: first(params.weightClass),
      },
      me,
    );
  const classLabel = classes.find((item) => String(item.id) === weightClass)?.name;
  const isOwnBoard =
    me.gender === gender && String(me.weightClass?.id) === weightClass;

  return (
    <>
      <LeaderboardHeader />
      <section aria-label="Rankings" className="space-y-5">
        <ExerciseSwitcher
          key={exercise.id}
          exercises={exercises}
          initial={exercises.indexOf(exercise)}
        >
          {boards.map((board, index) => (
            <ExerciseBoard
              key={exercises[index].id}
              {...board}
              exercise={exercises[index]}
              gender={gender}
              classes={classes}
              weightClass={weightClass}
              classLabel={classLabel}
              meId={me.id}
              isOwnBoard={isOwnBoard}
            />
          ))}
        </ExerciseSwitcher>
        <aside className="flex items-start gap-3 rounded-xl bg-surface-low p-4 text-sm leading-6 text-muted">
          <Icon
            name="shieldCheck"
            className="mt-0.5 size-5 shrink-0 text-accent"
          />
          <p>
            Only verified lifts are ranked. Each lifter appears once, with
            their best lift.
          </p>
        </aside>
      </section>
    </>
  );
}

function ExerciseBoard({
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
