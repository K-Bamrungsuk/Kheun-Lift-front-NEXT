import { redirect } from "next/navigation";
import { getUserAchievements } from "@/features/achievements/api-server";
import { AchievementsCard } from "@/features/achievements/components/achievements-card";
import { getUserLifts } from "@/features/lifts/api-server";
import { LiftLedger } from "@/features/lifts/components/lift-ledger";
import { PersonalRecords } from "@/features/lifts/components/personal-records";
import { getMe, getUser } from "@/features/users/api-server";
import { UserCard } from "@/features/users/components/user-card";
import { notFoundOnBadRequest } from "@/lib/api-server";

export default async function UserPage({ params }: PageProps<"/users/[id]">) {
  const { id } = await params;
  const [me, user, lifts, userAchievements] = await Promise.all([
    getMe(),
    getUser(id),
    getUserLifts(id),
    getUserAchievements(id),
  ]).catch(notFoundOnBadRequest);
  if (user.id === me.id) redirect("/profile");

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
      <div className="space-y-6">
        <UserCard user={user} heading="h1" />
        <AchievementsCard {...userAchievements} isOwner={false} />
      </div>
      <div className="space-y-6">
        <PersonalRecords lifts={lifts} />
        <LiftLedger lifts={lifts} isOwner={false} />
      </div>
    </div>
  );
}
