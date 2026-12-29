import { notFound, redirect } from "next/navigation";
import { ArrowLink } from "@/components/ui/arrow-link";
import { getUserForAdmin, getUserLiftsForAdmin } from "@/features/admin/api-server";
import { queueGrid } from "@/features/admin/components/admin-page-header";
import { Fact } from "@/components/ui/fact";
import { FilterProvider } from "@/features/admin/components/filter-provider";
import { LiftQueue } from "@/features/admin/components/queue/lift-queue";
import { ProfileCard } from "@/features/admin/components/profile-card";
import { UserLiftFilters } from "@/features/admin/components/lifters/user-lift-filters";
import { WeightClassBadge } from "@/features/lifts/components/weight-class-badge";
import { userLiftsHref } from "@/features/admin/queue-href";
import { userLiftQuerySchema } from "@/features/admin/types";
import { notFoundOnBadRequest } from "@/lib/api-server";

export default async function AdminUserPage({ params, searchParams }: PageProps<"/admin/users/[id]">) {
  const query = userLiftQuerySchema.safeParse(await searchParams);
  if (!query.success) notFound();

  const { id } = await params;
  const [user, liftPage] = await Promise.all([
    getUserForAdmin(id),
    getUserLiftsForAdmin(id, query.data),
  ]).catch(notFoundOnBadRequest);

  const lastPage = Math.max(1, Math.ceil(liftPage.total / liftPage.pageSize));
  if (query.data.page > lastPage) redirect(userLiftsHref(user.id, { ...query.data, page: lastPage }));

  return (
    <FilterProvider path={`/admin/users/${user.id}`} params={query.data} className="space-y-6">
      <div className="space-y-3">
        <ArrowLink back href="/admin/users">Lifters</ArrowLink>
        <ProfileCard user={user} label="Lifter profile">
          <Fact label="Weight class">
            <WeightClassBadge name={user.weightClass?.name} />
          </Fact>
        </ProfileCard>
      </div>
      <div className={queueGrid}>
        <UserLiftFilters counts={liftPage.counts} />
        {/* The key resets the selected lift when the filter or page changes. */}
        <LiftQueue
          key={userLiftsHref(user.id, query.data)}
          liftPage={liftPage}
          params={query.data}
          userId={user.id}
        />
      </div>
    </FilterProvider>
  );
}
