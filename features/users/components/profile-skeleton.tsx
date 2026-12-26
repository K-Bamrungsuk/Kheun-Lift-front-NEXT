import { SectionHeader } from "@/components/ui/section-header";
import { Skeleton } from "@/components/ui/skeleton";

// Keep this grid in step with the /profile and /users/[id] pages so nothing shifts when the data arrives.
export function ProfileSkeleton({ cardClass }: { cardClass: string }) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
      <div className="space-y-6">
        <Skeleton className={cardClass} />
        <Skeleton className="h-32 md:h-34 lg:aspect-square lg:h-auto" />
      </div>
      <div className="space-y-6">
        <div className="space-y-3">
          <SectionHeader title="Personal records" />
          <div className="grid grid-cols-3 gap-2.5">
            <Skeleton className="h-62 sm:h-75 md:h-91 lg:h-84 xl:h-95 2xl:h-110" />
            <Skeleton className="h-62 sm:h-75 md:h-91 lg:h-84 xl:h-95 2xl:h-110" />
            <Skeleton className="h-62 sm:h-75 md:h-91 lg:h-84 xl:h-95 2xl:h-110" />
          </div>
        </div>
        <Skeleton className="h-72" />
      </div>
    </div>
  );
}
