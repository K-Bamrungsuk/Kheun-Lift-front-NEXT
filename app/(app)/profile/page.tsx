import type { Metadata } from "next";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { Panel } from "@/components/ui/panel";
import { LogoutButton } from "@/features/auth/components/logout-button";
import { getMyLifts } from "@/features/lifts/api-server";
import { LiftLedger } from "@/features/lifts/components/lift-ledger";
import { PersonalRecords } from "@/features/lifts/components/personal-records";
import { getMe } from "@/features/users/api-server";
import { UserCard } from "@/features/users/components/user-card";
import { DeleteAccountButton } from "@/features/users/components/delete-account-button";
import { ProfileForm } from "@/features/users/forms/profile-form";
import { ProfileImageForm } from "@/features/users/forms/profile-image-form";

export const metadata: Metadata = { title: "Profile | Kheun Lift" };

export default async function ProfilePage() {
  const [user, lifts] = await Promise.all([getMe(), getMyLifts()]);
  return (
    <>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Profile
        </h1>
        <p className="mt-2 text-sm text-muted">
          Your identity. Your lifts. Your progress.
        </p>
      </header>
      <div className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)]">
        <UserCard
          user={user}
          label="Lifter profile"
          action={
            <ModalButton
              label="Edit profile"
              labelledBy="edit-profile-title"
              className="absolute right-3 top-3 grid size-11 place-items-center rounded-xl border-2 border-border text-muted transition-colors hover:bg-surface-high hover:text-foreground"
              trigger={<Icon name="pencil" className="size-5" />}
            >
              <Panel id="edit-profile-title" title="Edit profile">
                <ProfileForm user={user} />
              </Panel>
            </ModalButton>
          }
          avatar={
            <ModalButton
              label="Change profile image"
              labelledBy="image-title"
              className="relative shrink-0 rounded-full"
              trigger={
                <>
                  <Avatar src={user.profileImage} alt="" className="size-16" />
                  <span className="absolute -bottom-0.5 -right-0.5 grid size-6 place-items-center rounded-full border-2 border-surface bg-accent text-background">
                    <Icon name="camera" className="size-3.5" />
                  </span>
                </>
              }
            >
              <Panel id="image-title" title="Profile image">
                <ProfileImageForm user={user} />
              </Panel>
            </ModalButton>
          }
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
