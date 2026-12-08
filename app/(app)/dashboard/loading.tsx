import { Skeleton } from "@/components/ui/skeleton";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-6">
      <header>
        <Skeleton className="h-9 w-64 md:h-10" />
      </header>
      <div className="grid grid-cols-3 gap-2.5">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <Skeleton className="h-72" />
    </div>
  );
}
