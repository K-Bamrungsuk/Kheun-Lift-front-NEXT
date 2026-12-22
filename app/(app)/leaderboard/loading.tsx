import { Skeleton } from "@/components/ui/skeleton";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div className="mx-auto max-w-200 space-y-5">
      <LeaderboardHeader>
        <div className="flex gap-2">
          <Skeleton className="h-11 w-24" />
          <Skeleton className="h-11 w-32" />
        </div>
      </LeaderboardHeader>
      <Skeleton className="h-12 md:h-14" />
      <Skeleton className="h-96" />
    </div>
  );
}
