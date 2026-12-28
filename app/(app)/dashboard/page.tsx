import { NextAttempt } from "@/features/dashboard/components/next-attempt";
import { RecentLifts } from "@/features/dashboard/components/recent-lifts";
import { StandingList } from "@/features/dashboard/components/standing-list";
import { UnrankedList } from "@/features/dashboard/components/unranked-list";
import { getLeaderboard } from "@/features/leaderboards/api-server";
import { getExercises, getMyLifts } from "@/features/lifts/api-server";
import { getMe } from "@/features/users/api-server";

export default async function DashboardPage() {
  const [user, lifts, exercises] = await Promise.all([getMe(), getMyLifts(), getExercises()]);
  const { weightClass } = user;
  const leaderboards = weightClass
    ? await Promise.all(
        exercises.map(({ id }) =>
          getLeaderboard({ exerciseId: id, weightClassId: String(weightClass.id) }),
        ),
      )
    : [];
  const boards = leaderboards.map(({ data, myStanding }) => ({
    standing: myStanding,
    lifters: data.map((entry) => ({
      userId: entry.userId,
      username: entry.user.username,
      weight: entry.weight,
    })),
  }));

  return (
    <>
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Welcome back, {user.username}
        </h1>
        {weightClass && (
          <p className="text-sm text-muted">
            Your class{" "}
            <b className="font-semibold text-accent">
              <span className="capitalize">{weightClass.gender}</span> · {weightClass.name}
            </b>
          </p>
        )}
      </header>
      <NextAttempt key={weightClass?.id} exercises={exercises} boards={boards} />
      <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
        {weightClass ? (
          <StandingList standings={boards.map((board) => board.standing)} />
        ) : (
          <UnrankedList exerciseNames={exercises.map((exercise) => exercise.name)} />
        )}
        <RecentLifts lifts={lifts.slice(0, 3)} />
      </div>
    </>
  );
}
