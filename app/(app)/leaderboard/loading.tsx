import { Skeleton } from "@/components/ui/skeleton";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div role="status" aria-label="Loading rankings" className="space-y-6">
      <LeaderboardHeader />
      <div className="space-y-5">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
          <Skeleton className="aspect-square lg:aspect-[4/3]" />
          <Skeleton className="aspect-square lg:aspect-[4/3]" />
          <Skeleton className="aspect-square lg:aspect-[4/3]" />
        </div>
        <div className="flex justify-center gap-3">
          <Skeleton className="h-13.5 w-26" />
          <Skeleton className="h-11 w-32 rounded-full" />
        </div>
        <Skeleton className="h-96" />
      </div>
    </div>
  );
}
