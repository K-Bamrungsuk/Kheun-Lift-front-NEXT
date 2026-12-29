import { Skeleton } from "@/components/ui/skeleton";
import { queueGrid } from "@/features/admin/components/admin-page-header";

export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Skeleton className="h-11 w-20" />
        <Skeleton className="h-52" />
      </div>
      <Skeleton className="h-14.5" />
      <div className={queueGrid}>
        <Skeleton className="h-160 lg:col-span-2 lg:row-span-2" />
        <Skeleton className="h-96 max-lg:hidden" />
      </div>
    </div>
  );
}
