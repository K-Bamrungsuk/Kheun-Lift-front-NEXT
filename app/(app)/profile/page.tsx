import { getUserAchievements } from "@/features/achievements/api-server";
import { AchievementsCard } from "@/features/achievements/components/achievements-card";
import { getMyLifts } from "@/features/lifts/api-server";
import { LiftLedger } from "@/features/lifts/components/lift-ledger";
import { PersonalRecords } from "@/features/lifts/components/personal-records";
import { getMe } from "@/features/users/api-server";
import { AccountSections } from "@/features/users/components/account-sections";
import { UserCard } from "@/features/users/components/user-card";
import { EditProfileButton } from "@/features/users/components/edit-profile-button";
import { ProfileHeader } from "@/features/users/components/profile-header";
import { ProfileImageButton } from "@/features/users/components/profile-image-button";

export default async function ProfilePage() {
  const [user, lifts, userAchievements] = await Promise.all([
    getMe(),
    getMyLifts(),
    getMe().then((me) => getUserAchievements(me.id)),
  ]);
  return (
    <>
      <ProfileHeader />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="space-y-6">
          <UserCard
            user={user}
            action={<EditProfileButton user={user} />}
            avatar={<ProfileImageButton user={user} />}
          />
          <AchievementsCard {...userAchievements} isOwner />
        </div>
        <div className="space-y-6">
          <PersonalRecords lifts={lifts} />
          <LiftLedger lifts={lifts} isOwner />
        </div>
      </div>
      <AccountSections />
    </>
  );
}
