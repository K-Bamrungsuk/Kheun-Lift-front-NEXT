import { Skeleton } from "@/components/ui/skeleton";
import { AdminPageHeader, queueGrid } from "@/features/admin/components/admin-page-header";
import { statsGrid } from "@/features/admin/components/ai-logs/ai-stats";
import { statCardGrid } from "@/features/admin/components/stat-card";

export default function Loading() {
  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="Automated checks" title="AI Logs" />
      <div className="space-y-4 lg:space-y-6">
        <div className="space-y-3">
          <Skeleton className="h-6 w-36" />
          <div className={statCardGrid}>
            {[0, 1, 2, 3].map((card) => (
              <Skeleton key={card} className="h-46" />
            ))}
          </div>
        </div>
        <div className={statsGrid}>
          <Skeleton className="h-90 lg:col-span-2" />
          <Skeleton className="h-90" />
        </div>
      </div>
      <section className="space-y-3">
        <Skeleton className="h-12 w-72" />
        <div className={queueGrid}>
          <Skeleton className="h-160 lg:col-span-2 lg:row-span-2" />
          <Skeleton className="h-96 max-lg:hidden" />
        </div>
      </section>
    </div>
  );
}
