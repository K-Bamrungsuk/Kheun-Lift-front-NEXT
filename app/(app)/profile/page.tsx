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
  const [user, lifts] = await Promise.all([getMe(), getMyLifts()]);
  return (
    <>
      <ProfileHeader />
      <div className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)]">
        <UserCard
          user={user}
          label="Lifter profile"
          action={<EditProfileButton user={user} />}
          avatar={<ProfileImageButton user={user} />}
        />
        <div className="grid min-w-0 grid-cols-1 gap-6 md:contents xl:grid">
          <div className="md:order-first md:col-span-2 xl:col-span-1">
            <PersonalRecords lifts={lifts} />
          </div>
          <div className="min-w-0">
            <LiftLedger lifts={lifts} isOwner />
          </div>
        </div>
      </div>
      <AccountSections />
    </>
  );
}
