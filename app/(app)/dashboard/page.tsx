import type { Metadata } from "next";
import { getRandomLeaderboards } from "@/features/leaderboard/api-server";
import { LeaderboardPreview } from "@/features/leaderboard/components/leaderboard-preview";
import { getMyLifts } from "@/features/lifts/api-server";
import { LiftHistory } from "@/features/lifts/components/lift-history";
import { PersonalRecords } from "@/features/lifts/components/personal-records";
import { getMe } from "@/features/user/api-server";

export const metadata: Metadata = { title: "Dashboard | Kheun Lift" };

export default async function DashboardPage() {
  const [user, lifts, boards] = await Promise.all([
    getMe(),
    getMyLifts(),
    getRandomLeaderboards(),
  ]);
  return (
    <>
      <header>
        <h1 className="text-2xl font-semibold tracking-tight md:text-4xl">
          Welcome back, {user.username}
        </h1>
      </header>
      <section aria-labelledby="leaderboards-title" className="space-y-3">
        <div>
          <h2
            id="leaderboards-title"
            className="text-xs font-semibold uppercase tracking-widest text-muted"
          >
            Leaderboards
          </h2>
          <p className="mt-1 text-sm text-muted">
            A random weight class for each lift, new on every visit.
          </p>
        </div>
        {boards.length === 0 ? (
          <p className="rounded-xl bg-surface p-5 text-sm text-muted">
            No verified lifts yet.
          </p>
        ) : (
          <div className="relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 scroll-px-4 md:-mx-8 md:px-8 md:scroll-px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
            {boards.map((board) => (
              <div
                key={board.exerciseId}
                className="w-[85%] shrink-0 snap-start md:w-[45%] lg:w-auto"
              >
                <LeaderboardPreview board={board} />
              </div>
            ))}
          </div>
        )}
      </section>
      <PersonalRecords lifts={lifts} title="Your personal records" />
      <LiftHistory
        lifts={lifts.slice(0, 5)}
        title="Your recent lifts"
        viewAllHref="/profile#recent-activity"
        isOwner
      />
    </>
  );
}
