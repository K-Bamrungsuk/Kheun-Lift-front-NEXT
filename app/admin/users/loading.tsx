import { Skeleton } from "@/components/ui/skeleton";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";

export default function Loading() {
  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Lifter directory" title="Lifters" />
      <Skeleton className="h-180" />
    </div>
  );
}
