import type { Metadata } from "next";
import { getMyStandings } from "@/features/leaderboards/api-server";
import { NextTarget } from "@/features/dashboard/components/next-target";
import { StandingList } from "@/features/dashboard/components/standing-list";
import { getMyLifts } from "@/features/lifts/api-server";
import { LiftReviewNotice } from "@/features/dashboard/components/lift-review-notice";
import { LogLiftPanel } from "@/features/lifts/components/log-lift-panel";
import { RecentLifts } from "@/features/dashboard/components/recent-lifts";
import { getMe } from "@/features/users/api-server";
import type { WeightClass } from "@/features/users/types";

export const metadata: Metadata = { title: "Dashboard | Kheun Lift" };

export default async function DashboardPage() {
  const [user, lifts, standings] = await Promise.all([
    getMe(),
    getMyLifts(),
    getMyStandings(),
  ]);

  return (
    <>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <header className="space-y-2.5">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Welcome back, {user.username}
          </h1>
          {user.weightClass && <ClassPill weightClass={user.weightClass} />}
        </header>
        <LiftReviewNotice lifts={lifts} />
      </div>
      {standings.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-[7fr_5fr] lg:grid-rows-[auto_1fr] lg:gap-5">
          <NextTarget standings={standings} logLift={<LogLiftPanel />} />
          <StandingList standings={standings} />
          <RecentLifts lifts={lifts.slice(0, 3)} />
        </div>
      ) : (
        <RecentLifts lifts={lifts.slice(0, 3)} />
      )}
    </>
  );
}

function ClassPill({ weightClass }: { weightClass: WeightClass }) {
  return (
    <p className="inline-flex min-h-9 items-center gap-2 rounded-full bg-surface-low px-3.5 text-[13px] text-muted">
      Your class
      <b className="font-semibold text-foreground">
        <span className="capitalize">{weightClass.gender}</span> · {weightClass.name}
      </b>
    </p>
  );
}
