import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getUserLifts } from "@/features/lifts/api-server";
import { LiftHistory } from "@/features/lifts/components/lift-history";
import { PersonalRecords } from "@/features/lifts/components/personal-records";
import { getMe, getUser } from "@/features/users/api-server";
import { AthleteCard } from "@/features/users/components/athlete-card";
import { notFoundOnBadRequest } from "@/lib/api-server";

export const metadata: Metadata = { title: "Athlete | Kheun Lift" };

export default async function UserPage({ params }: PageProps<"/users/[id]">) {
  const { id } = await params;
  const [me, user, lifts] = await Promise.all([getMe(), getUser(id), getUserLifts(id)]).catch(
    notFoundOnBadRequest,
  );
  if (user.id === me.id) redirect("/profile");

  return (
    <div className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)]">
      <AthleteCard user={user} label="Athlete profile" heading="h1" />
      <div className="min-w-0 space-y-6">
        <PersonalRecords lifts={lifts} />
        <LiftHistory lifts={lifts} isOwner={false} empty="No verified lifts yet." />
      </div>
    </div>
  );
}
