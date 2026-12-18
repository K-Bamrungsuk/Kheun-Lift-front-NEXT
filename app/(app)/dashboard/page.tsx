import type { Metadata } from "next";
import { getMyStandings } from "@/features/leaderboards/api-server";
import { UnrankedTarget } from "@/features/dashboard/components/unranked-target";
import { NextTarget } from "@/features/dashboard/components/next-target";
import { StandingList } from "@/features/dashboard/components/standing-list";
import { UnrankedList } from "@/features/dashboard/components/unranked-list";
import { getExercises, getMyLifts } from "@/features/lifts/api-server";
import { LogLiftButton } from "@/features/lifts/components/log-lift-button";
import { RecentLifts } from "@/features/dashboard/components/recent-lifts";
import { getMe } from "@/features/users/api-server";
import { isProfileComplete } from "@/features/users/is-profile-complete";

export const metadata: Metadata = { title: "Dashboard | Kheun Lift" };

export default async function DashboardPage() {
  const [user, lifts, standings, exercises] = await Promise.all([
    getMe(),
    getMyLifts(),
    getMyStandings(),
    getExercises(),
  ]);
  const exerciseNames = exercises.map((exercise) => exercise.name);

  return (
    <>
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Welcome back, {user.username}
        </h1>
        {user.weightClass && (
          <p className="text-sm text-muted">
            Your class{" "}
            <b className="font-semibold text-accent">
              <span className="capitalize">{user.weightClass.gender}</span> · {user.weightClass.name}
            </b>
          </p>
        )}
      </header>
      {standings.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-[7fr_5fr] lg:grid-rows-[auto_1fr] lg:gap-5">
          <NextTarget standings={standings} logLiftButton={<LogLiftButton className="shrink-0" />} />
          <StandingList standings={standings} />
          <RecentLifts lifts={lifts.slice(0, 3)} />
        </div>
      ) : !isProfileComplete(user) ? (
        <div className="grid gap-4 lg:grid-cols-[7fr_5fr] lg:grid-rows-[auto_1fr] lg:gap-5">
          <UnrankedTarget exerciseNames={exerciseNames} />
          <UnrankedList exerciseNames={exerciseNames} />
          <RecentLifts lifts={lifts.slice(0, 3)} />
        </div>
      ) : (
        <RecentLifts lifts={lifts.slice(0, 3)} />
      )}
    </>
  );
}
