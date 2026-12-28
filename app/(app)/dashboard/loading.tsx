import { Skeleton } from "@/components/ui/skeleton";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-9 w-64 md:h-10" />
        <Skeleton className="h-5 w-44" />
      </div>
      <Skeleton className="h-[41rem] rounded-[20px] md:h-[34rem]" />
      <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
        <Skeleton className="h-85 rounded-[20px]" />
        <Skeleton className="h-100 rounded-[20px]" />
      </div>
    </div>
  );
}
