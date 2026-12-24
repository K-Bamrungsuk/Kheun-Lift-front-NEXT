import { notFound, redirect } from "next/navigation";
import { getLiftsForAdmin, requireAdmin } from "@/features/admin/api-server";
import { LiftQueue } from "@/features/admin/components/queue/lift-queue";
import { LiftQueueFilters } from "@/features/admin/components/queue/lift-queue-filters";
import { AdminPageHeader, queueGrid } from "@/features/admin/components/admin-page-header";
import { StatusCards } from "@/features/admin/components/queue/status-cards";
import { queueHref } from "@/features/admin/queue-href";
import { adminLiftQuerySchema } from "@/features/admin/types";
import { getExercises } from "@/features/lifts/api-server";
import { notFoundOnBadRequest } from "@/lib/api-server";

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  // Admins only, anyone else gets a 404.
  await requireAdmin();

  // Check the filters and page number in the URL.
  const query = adminLiftQuerySchema.safeParse(await searchParams);
  if (!query.success) notFound();
  const params = query.data;

  // Load the lifts and the exercise names together.
  const [liftPage, exercises] = await Promise.all([
    getLiftsForAdmin(params),
    getExercises(),
  ]).catch(notFoundOnBadRequest);

  // The URL names an exercise that does not exist.
  if (params.exerciseId && !exercises.some((item) => item.id === params.exerciseId)) notFound();

  // Past the last page, for example after reviewing every lift on it: go to the last one.
  const lastPage = Math.max(1, Math.ceil(liftPage.total / liftPage.pageSize));
  if (params.page > lastPage) redirect(queueHref({ ...params, page: lastPage }));

  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Moderation &amp; verification" title="Lift Verification Queue" />
      <StatusCards counts={liftPage.counts} params={params} />
      <div className={queueGrid}>
        <LiftQueueFilters params={params} exercises={exercises} />
        {/* The key resets the selected lift when the filters or page change. */}
        <LiftQueue key={queueHref(params)} liftPage={liftPage} params={params} />
      </div>
    </div>
  );
}
