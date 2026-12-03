import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading athlete"
      className="grid items-start gap-6 md:grid-cols-[300px_minmax(0,1fr)]"
    >
      <Skeleton className="h-80" />
      <div className="space-y-6">
        <div className="grid grid-cols-3 gap-2.5">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <Skeleton className="h-72" />
      </div>
    </div>
  );
}
