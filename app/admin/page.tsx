import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { getLiftsForAdmin, requireAdmin } from "@/features/admin/api-server";
import { LiftQueue } from "@/features/admin/components/lift-queue";
import { LiftQueueFilters } from "@/features/admin/components/lift-queue-filters";
import { LiftQueueHeader, queueGrid } from "@/features/admin/components/lift-queue-header";
import { StatusCards } from "@/features/admin/components/status-cards";
import { queueHref } from "@/features/admin/queue-href";
import { getExercises } from "@/features/lifts/api-server";
import { statusFilterSchema } from "@/features/lifts/types";
import { notFoundOnBadRequest } from "@/lib/api-server";

const querySchema = z.object({
  status: statusFilterSchema.default("pending"),
  exerciseId: z.coerce.number().int().positive().optional(),
  search: z.string().trim().optional(),
  page: z.coerce.number().int().positive().default(1),
});

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  const query = querySchema.safeParse(await searchParams);
  if (!query.success) notFound();
  const params = query.data;
  const [liftPage, exercises] = await Promise.all([
    getLiftsForAdmin(params),
    getExercises(),
  ]).catch(notFoundOnBadRequest);
  if (params.exerciseId && !exercises.some((item) => item.id === params.exerciseId)) notFound();

  // Reviewing every lift on the last page leaves that page empty.
  const lastPage = Math.max(1, Math.ceil(liftPage.total / liftPage.pageSize));
  if (params.page > lastPage) redirect(queueHref({ ...params, page: lastPage }));

  return (
    <div className="space-y-6">
      <LiftQueueHeader />
      <StatusCards counts={liftPage.counts} params={params} />
      <div className={queueGrid}>
        <LiftQueueFilters params={params} exercises={exercises} />
        <LiftQueue key={queueHref(params)} liftPage={liftPage} params={params} />
      </div>
    </div>
  );
}
