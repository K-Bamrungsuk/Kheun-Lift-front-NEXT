import { SectionHeader } from "@/components/ui/section-header";
import { Skeleton } from "@/components/ui/skeleton";
import { ProfileHeader } from "@/features/users/components/profile-header";

// Keep this grid in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div className="space-y-6">
      <ProfileHeader />
      <div className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)]">
        <Skeleton className="h-80" />
        <div className="grid min-w-0 grid-cols-1 gap-6 md:contents xl:grid">
          <div className="space-y-3 md:order-first md:col-span-2 xl:col-span-1">
            <SectionHeader title="Personal records" />
            <div className="grid grid-cols-3 gap-2.5">
              <Skeleton className="h-62 md:h-91 lg:h-98 xl:h-95 2xl:h-110" />
              <Skeleton className="h-62 md:h-91 lg:h-98 xl:h-95 2xl:h-110" />
              <Skeleton className="h-62 md:h-91 lg:h-98 xl:h-95 2xl:h-110" />
            </div>
          </div>
          <Skeleton className="h-72" />
        </div>
      </div>
    </div>
  );
}
