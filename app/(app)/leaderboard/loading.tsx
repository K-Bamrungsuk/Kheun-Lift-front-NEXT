import { Skeleton } from "@/components/ui/skeleton";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div className="mx-auto max-w-240 space-y-5">
      <LeaderboardHeader />
      <Skeleton className="h-68 md:h-131" />
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <Skeleton className="h-12.5 w-48" />
        <Skeleton className="h-11 lg:w-150" />
      </div>
      <Skeleton className="h-17" />
      <div className="grid grid-cols-3 items-end gap-2 pt-4 md:gap-4 md:pt-6">
        <Skeleton className="h-52.5 md:h-60.5" />
        <Skeleton className="h-58.5 md:h-68.5" />
        <Skeleton className="h-50.5 md:h-58.5" />
      </div>
      <Skeleton className="h-96" />
    </div>
  );
}
