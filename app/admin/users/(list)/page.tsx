import { notFound, redirect } from "next/navigation";
import { getUsersForAdmin } from "@/features/admin/api-server";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { AdminToolbar } from "@/features/admin/components/admin-toolbar";
import { FilterChips } from "@/features/admin/components/filter-chips";
import { FilterProvider } from "@/features/admin/components/filter-provider";
import { UserList } from "@/features/admin/components/lifters/user-list";
import { userFilterGroups } from "@/features/admin/filter-groups";
import { userListHref } from "@/features/admin/queue-href";
import { adminUserQuerySchema } from "@/features/admin/types";
import { getWeightClasses } from "@/features/leaderboards/api-server";
import { notFoundOnBadRequest } from "@/lib/api-server";

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Most pending", value: "pending" },
  { label: "Name", value: "name" },
];

export default async function AdminUsersPage({ searchParams }: PageProps<"/admin/users">) {
  const query = adminUserQuerySchema.safeParse(await searchParams);
  if (!query.success) notFound();
  const params = query.data;

  const [userPage, men, women] = await Promise.all([
    getUsersForAdmin(params),
    getWeightClasses("male"),
    getWeightClasses("female"),
  ]).catch(notFoundOnBadRequest);
  const classes = [...men, ...women];
  const chosenClass = classes.find(({ id, gender }) => id === params.weightClassId && gender === params.gender);

  if (typeof params.weightClassId === "number" && !chosenClass) notFound();

  const lastPage = Math.max(1, Math.ceil(userPage.total / userPage.pageSize));
  if (params.page > lastPage) redirect(userListHref({ ...params, page: lastPage }));

  const groups = userFilterGroups(classes);

  return (
    <FilterProvider path="/admin/users" params={params} className="space-y-6">
      <AdminPageHeader eyebrow="Lifter directory" title="Lifters" />
      <div>
        <div className="space-y-3 rounded-t-xl border border-border bg-surface p-4">
          <AdminToolbar sortOptions={sortOptions} groups={groups} />
          <FilterChips groups={groups} />
        </div>
        <UserList userPage={userPage} params={params} />
      </div>
    </FilterProvider>
  );
}
