import type { Metadata } from "next";
import { Icon } from "@/components/ui/icon";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";
import {
  ExerciseTabs,
  LeaderboardFilters,
} from "@/features/leaderboards/components/leaderboard-filters";
import { LeaderboardTable } from "@/features/leaderboards/components/leaderboard-table";
import { MyRank } from "@/features/leaderboards/components/my-rank";
import { loadLeaderboard } from "@/features/leaderboards/load-leaderboard";
import { getMe } from "@/features/users/api-server";

export const metadata: Metadata = { title: "Leaderboard | Kheun Lift" };

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export default async function LeaderboardPage({
  searchParams,
}: PageProps<"/leaderboard">) {
  const [params, me] = await Promise.all([searchParams, getMe()]);
  const { exercises, exercise, gender, classes, weightClass, entries, standing } =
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
        <ExerciseTabs
          exercises={exercises}
          current={exercise.id}
          gender={gender}
          weightClass={weightClass}
        />
        <div className="flex flex-wrap items-center justify-center gap-3">
          <LeaderboardFilters
            exerciseId={exercise.id}
            gender={gender}
            classes={classes}
            weightClass={weightClass}
            classLabel={classLabel}
          />
          {standing.total > 0 && (
            <p className="flex min-h-11 items-center gap-2 rounded-full bg-surface-low/50 px-4 text-sm text-muted">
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
          <LeaderboardTable
            entries={entries}
            meId={me.id}
            caption={`${exercise.name} rankings, ${gender} ${classLabel}`}
          />
        )}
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
