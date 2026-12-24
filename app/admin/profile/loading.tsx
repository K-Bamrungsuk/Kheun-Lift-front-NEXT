import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-52" />
      <div className="pt-10">
        <Skeleton className="h-26" />
      </div>
      <Skeleton className="h-26" />
    </div>
  );
}
