import { Skeleton } from "@/components/ui/skeleton";
import { LeaderboardHeader } from "@/features/leaderboards/components/leaderboard-header";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div className="mx-auto max-w-240 space-y-5 xl:max-w-none">
      <LeaderboardHeader />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:items-start">
        <div className="min-w-0 space-y-5">
          <div className="rounded-2xl bg-[#0f1929] px-2 pb-2 md:pb-3">
            <div className="mx-auto mb-2 aspect-[8/5] max-w-180 md:mb-3" />
            <Skeleton className="mx-auto h-12.5 max-w-180" />
          </div>
          <div className="flex flex-col gap-3 lg:flex-row xl:flex-col">
            <Skeleton className="h-27 lg:w-56 xl:w-auto" />
            <Skeleton className="h-25.5 lg:h-27 lg:grow xl:h-38.5" />
          </div>
          <Skeleton className="h-17" />
        </div>
        <div className="space-y-5">
          <div className="grid grid-cols-3 items-end gap-2 pt-4 md:gap-4 md:pt-6">
            <Skeleton className="h-52.5 md:h-57.5" />
            <Skeleton className="h-58.5 md:h-64.5" />
            <Skeleton className="h-50.5 md:h-55.5" />
          </div>
          <Skeleton className="h-96" />
        </div>
      </div>
    </div>
  );
}
