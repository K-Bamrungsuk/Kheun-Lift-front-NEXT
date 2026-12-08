import type { Metadata } from "next";
import { getMyLifts } from "@/features/lifts/api-server";
import { LiftHistory } from "@/features/lifts/components/lift-history";
import { PersonalRecords } from "@/features/lifts/components/personal-records";
import { getMe } from "@/features/user/api-server";

export const metadata: Metadata = { title: "Dashboard | Kheun Lift" };

export default async function DashboardPage() {
  const [user, lifts] = await Promise.all([getMe(), getMyLifts()]);
  return (
    <>
      <header>
        <h1 className="text-2xl font-semibold tracking-tight md:text-4xl">
          Welcome back, {user.username}
        </h1>
      </header>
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
