import { notFound, redirect } from "next/navigation";
import { getLiftsForAdmin } from "@/features/admin/api-server";
import { FilterProvider } from "@/features/admin/components/filter-provider";
import { LiftQueue } from "@/features/admin/components/queue/lift-queue";
import { LiftQueueFilters } from "@/features/admin/components/queue/lift-queue-filters";
import { AdminPageHeader, queueGrid } from "@/features/admin/components/admin-page-header";
import { StatusCards } from "@/features/admin/components/queue/status-cards";
import { liftFilterGroups } from "@/features/admin/filter-groups";
import { queueHref } from "@/features/admin/queue-href";
import { adminLiftQuerySchema } from "@/features/admin/types";
import { getWeightClasses } from "@/features/leaderboards/api-server";
import { getExercises } from "@/features/lifts/api-server";
import { notFoundOnBadRequest } from "@/lib/api-server";

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  const query = adminLiftQuerySchema.safeParse(await searchParams);
  if (!query.success) notFound();
  const params = query.data;

  const [liftPage, exercises, men, women] = await Promise.all([
    getLiftsForAdmin(params),
    getExercises(),
    getWeightClasses("male"),
    getWeightClasses("female"),
  ]).catch(notFoundOnBadRequest);
  const classes = [...men, ...women];
  const chosenClass = classes.find(({ id, gender }) => id === params.weightClassId && gender === params.gender);

  if (params.exerciseId && !exercises.some((item) => item.id === params.exerciseId)) notFound();
  if (params.weightClassId && !chosenClass) notFound();

  // Past the last page, for example after reviewing every lift on it: go to the last one.
  const lastPage = Math.max(1, Math.ceil(liftPage.total / liftPage.pageSize));
  if (params.page > lastPage) redirect(queueHref({ ...params, page: lastPage }));

  return (
    <FilterProvider path="/admin" params={params} className="space-y-6">
      <AdminPageHeader eyebrow="Moderation &amp; verification" title="Lift Verification Queue" />
      <StatusCards counts={liftPage.counts} params={params} />
      <div className={queueGrid}>
        <LiftQueueFilters
          status={params.status}
          exercises={exercises}
          groups={liftFilterGroups(classes)}
        />
        {/* The key resets the selected lift when the filters or page change. */}
        <LiftQueue key={queueHref(params)} liftPage={liftPage} params={params} />
      </div>
    </FilterProvider>
  );
}
