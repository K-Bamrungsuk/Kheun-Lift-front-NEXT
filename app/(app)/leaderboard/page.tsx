import { Fragment } from "react";
import { ExerciseSwitcher } from "@/features/leaderboards/components/exercise-switcher";
import { LeaderboardFilters } from "@/features/leaderboards/components/leaderboard-filters";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";
import { MyRank } from "@/features/leaderboards/components/my-rank";
import { PagedLeaderboardTable } from "@/features/leaderboards/components/paged-leaderboard-table";
import { loadLeaderboard } from "@/features/leaderboards/load-leaderboard";
import { getMe } from "@/features/users/api-server";

export default async function LeaderboardPage({
  searchParams,
}: PageProps<"/leaderboard">) {
  const [params, me] = await Promise.all([searchParams, getMe()]);
  const {
    exercises,
    gender,
    classes,
    weightClass,
    isOwnBoard,
    boards,
  } = await loadLeaderboard(params, me);

  return (
    <div className="mx-auto max-w-240 space-y-5 xl:max-w-none">
      <LeaderboardHeader />
      <ExerciseSwitcher
        exercises={exercises}
        sidebars={boards.map((board, index) => (
          <Fragment key={exercises[index].id}>
            <LeaderboardFilters
              exerciseId={exercises[index].id}
              gender={gender}
              classes={classes}
              weightClass={weightClass}
            />
            <MyRank standing={board.standing} isOwnBoard={isOwnBoard} podiumWeight={board.entries[2]?.weight} />
          </Fragment>
        ))}
      >
        {boards.map((board, index) => (
          <PagedLeaderboardTable
            key={`${exercises[index].id}-${gender}-${weightClass}`}
            initialEntries={board.entries}
            total={board.standing.total}
            exerciseId={exercises[index].id}
            gender={gender}
            weightClassId={weightClass}
            meId={me.id}
          />
        ))}
      </ExerciseSwitcher>
    </div>
  );
}
