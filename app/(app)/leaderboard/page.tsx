import { ExerciseBoard } from "@/features/leaderboards/components/exercise-board";
import { ExerciseSwitcher } from "@/features/leaderboards/components/exercise-switcher";
import { LeaderboardFilters } from "@/features/leaderboards/components/leaderboard-filters";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";
import { loadLeaderboard } from "@/features/leaderboards/load-leaderboard";
import { getMe } from "@/features/users/api-server";

export default async function LeaderboardPage({
  searchParams,
}: PageProps<"/leaderboard">) {
  const [params, me] = await Promise.all([searchParams, getMe()]);
  const {
    exercises,
    exercise,
    gender,
    classes,
    weightClass,
    classLabel,
    isOwnBoard,
    boards,
  } = await loadLeaderboard(params, me);

  return (
    <div className="mx-auto max-w-200 space-y-5">
      <ExerciseSwitcher
        key={exercise.id}
        exercises={exercises}
        initial={exercises.indexOf(exercise)}
        headers={boards.map((board, index) => (
          <LeaderboardHeader key={exercises[index].id} total={board.standing.total}>
            <LeaderboardFilters
              exerciseId={exercises[index].id}
              gender={gender}
              classes={classes}
              weightClass={weightClass}
              classLabel={classLabel}
            />
          </LeaderboardHeader>
        ))}
      >
        {boards.map((board, index) => (
          <ExerciseBoard
            key={exercises[index].id}
            {...board}
            exercise={exercises[index]}
            gender={gender}
            weightClass={weightClass}
            meId={me.id}
            isOwnBoard={isOwnBoard}
          />
        ))}
      </ExerciseSwitcher>
    </div>
  );
}
