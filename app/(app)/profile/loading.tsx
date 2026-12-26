import { ProfileHeader } from "@/features/users/components/profile-header";
import { ProfileSkeleton } from "@/features/users/components/profile-skeleton";

export default function Loading() {
  return (
    <div className="space-y-6">
      <ProfileHeader />
      <ProfileSkeleton cardClass="h-78 md:h-80" />
    </div>
  );
}
