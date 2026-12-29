import { Skeleton } from "@/components/ui/skeleton";
import { AdminPageHeader, queueGrid } from "@/features/admin/components/admin-page-header";
import { statusCardGrid } from "@/features/admin/components/queue/status-cards";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Moderation &amp; verification" title="Lift Verification Queue" />
      <div className="space-y-3">
        <Skeleton className="h-6 w-36" />
        <div className={statusCardGrid}>
          {[0, 1, 2, 3].map((card) => (
            <Skeleton key={card} className="h-37 md:h-46" />
          ))}
        </div>
      </div>
      <Skeleton className="h-43 sm:h-29 xl:h-14.5" />
      <div className={queueGrid}>
        <Skeleton className="h-160 lg:col-span-2 lg:row-span-2" />
        <Skeleton className="h-96 max-lg:hidden" />
      </div>
    </div>
  );
}
