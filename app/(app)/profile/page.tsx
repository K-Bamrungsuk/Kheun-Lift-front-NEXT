import type { Metadata } from "next";
import { LogoutButton } from "@/features/auth/components/logout-button";
import { getMyLifts } from "@/features/lifts/api-server";
import { LiftLedger } from "@/features/lifts/components/lift-ledger";
import { PersonalRecords } from "@/features/lifts/components/personal-records";
import { getMe } from "@/features/users/api-server";
import { UserCard } from "@/features/users/components/user-card";
import { DeleteAccountButton } from "@/features/users/components/delete-account-button";
import { EditProfileButton } from "@/features/users/components/edit-profile-button";
import { ProfileHeader } from "@/features/users/components/profile-header";
import { ProfileImageButton } from "@/features/users/components/profile-image-button";

export const metadata: Metadata = { title: "Profile | Kheun Lift" };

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
        <div className="md:order-first md:col-span-2">
          <PersonalRecords lifts={lifts} />
        </div>
        <div className="min-w-0">
          <LiftLedger lifts={lifts} isOwner />
        </div>
      </div>
      <section aria-labelledby="account-title" className="pt-10">
        <h2 id="account-title" className="mb-2 text-sm font-semibold">
          Account
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border p-4">
          <div className="flex-1">
            <h3 className="text-sm font-semibold">Log out</h3>
            <p className="mt-0.5 text-sm text-muted">On this device only.</p>
          </div>
          <LogoutButton />
        </div>
      </section>
      <section aria-labelledby="danger-title">
        <h2 id="danger-title" className="mb-2 text-sm font-semibold">
          Danger zone
        </h2>
        <div className="flex items-center justify-between gap-4 rounded-xl border border-danger/50 p-4">
          <div>
            <h3 className="text-sm font-semibold">Delete account</h3>
            <p className="mt-0.5 text-sm text-muted">This can&apos;t be undone.</p>
          </div>
          <DeleteAccountButton />
        </div>
      </section>
    </>
  );
}
