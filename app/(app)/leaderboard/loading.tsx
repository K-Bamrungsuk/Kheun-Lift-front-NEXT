import { Skeleton } from "@/components/ui/skeleton";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div role="status" aria-label="Loading rankings" className="space-y-6">
      <LeaderboardHeader />
      <div className="space-y-5">
        <div className="mx-auto max-w-2xl overflow-hidden rounded-[20px]">
          <Skeleton className="aspect-[8/5] min-h-56 rounded-none" />
          <Skeleton className="h-7 rounded-none lg:h-12.5" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-11 w-24" />
          <Skeleton className="h-11 w-32" />
        </div>
        <Skeleton className="h-96" />
      </div>
    </div>
  );
}
