import { LeaderboardPreview } from "@/features/leaderboard/components/leaderboard-preview";
import type { RandomLeaderboard } from "@/features/leaderboard/types";
import { LiftHistory } from "@/features/lifts/components/lift-history";
import { PersonalRecords } from "@/features/lifts/components/personal-records";
import type { LiftRecord } from "@/features/lifts/types";
import { AthleteCard } from "@/features/user/components/athlete-card";
import type { User } from "@/features/user/types";

export function DashboardOverview({
  user,
  lifts,
  leaderboard,
}: {
  user: User;
  lifts: LiftRecord[];
  leaderboard: RandomLeaderboard | null;
}) {
  return (
    <>
      <header>
        <p className="mb-2 text-xs uppercase tracking-widest text-accent">
          Your training space
        </p>
        <h1 className="text-2xl font-semibold tracking-tight md:text-4xl">
          Welcome back, {user.username}
        </h1>
        <p className="mt-2 text-sm text-muted">
          Build strength. Keep the record.
        </p>
      </header>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <LeaderboardPreview leaderboard={leaderboard} />
        <AthleteCard user={user} label="Athlete overview" />
      </div>
      <PersonalRecords lifts={lifts} />
      <LiftHistory
        lifts={lifts.slice(0, 5)}
        title="Recent lifts"
        viewAllHref="/profile#recent-activity"
        isOwner
      />
    </>
  );
}
