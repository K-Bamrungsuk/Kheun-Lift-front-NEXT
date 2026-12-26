import { Skeleton } from "@/components/ui/skeleton";
import { AdminPageHeader, queueGrid } from "@/features/admin/components/admin-page-header";

export default function Loading() {
  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="Automated checks" title="AI Logs" />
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
