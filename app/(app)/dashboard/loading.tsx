import { Skeleton } from "@/components/ui/skeleton";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2.5">
          <Skeleton className="h-9 w-64 md:h-10" />
          <Skeleton className="h-9 w-44 rounded-full" />
        </div>
        <Skeleton className="h-11 w-52 rounded-full" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[7fr_5fr] lg:grid-rows-[auto_1fr] lg:gap-5">
        <Skeleton className="h-[34rem] rounded-[20px] lg:row-span-2 lg:h-auto" />
        <Skeleton className="h-72 rounded-[20px]" />
        <Skeleton className="h-72 rounded-[20px]" />
      </div>
    </div>
  );
}
