import { Skeleton } from "@/components/ui/skeleton";
import { ProfileHeader } from "@/features/users/components/profile-header";

// Keep this grid in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div role="status" aria-label="Loading profile" className="space-y-6">
      <ProfileHeader />
      <div className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)]">
        <Skeleton className="h-80" />
        <div className="grid grid-cols-3 gap-2.5 md:order-first md:col-span-2">
          <Skeleton className="h-44 md:h-70 lg:h-84" />
          <Skeleton className="h-44 md:h-70 lg:h-84" />
          <Skeleton className="h-44 md:h-70 lg:h-84" />
        </div>
        <Skeleton className="h-72" />
      </div>
    </div>
  );
}
