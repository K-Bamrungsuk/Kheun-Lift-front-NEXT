import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";
import { ExerciseBoard } from "@/features/leaderboards/components/exercise-board";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";
import { ExerciseSwitcher } from "@/features/leaderboards/components/exercise-switcher";
import { loadLeaderboard } from "@/features/leaderboards/load-leaderboard";
import { getMe } from "@/features/users/api-server";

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
