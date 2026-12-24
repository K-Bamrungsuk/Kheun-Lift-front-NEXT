import { notFound, redirect } from "next/navigation";
import { getUsersForAdmin, requireAdmin } from "@/features/admin/api-server";
import { AdminPageHeader } from "@/features/admin/components/admin-page-header";
import { AdminSearch } from "@/features/admin/components/admin-search";
import { UserList } from "@/features/admin/components/lifters/user-list";
import { userListHref } from "@/features/admin/queue-href";
import { adminUserQuerySchema } from "@/features/admin/types";
import { notFoundOnBadRequest } from "@/lib/api-server";

export default async function AdminUsersPage({ searchParams }: PageProps<"/admin/users">) {
  await requireAdmin();

  const query = adminUserQuerySchema.safeParse(await searchParams);
  if (!query.success) notFound();
  const { search, page } = query.data;

  const userPage = await getUsersForAdmin(query.data).catch(notFoundOnBadRequest);
  const lastPage = Math.max(1, Math.ceil(userPage.total / userPage.pageSize));
  if (page > lastPage) redirect(userListHref({ search, page: lastPage }));

  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Lifter directory" title="Lifters" />
      <div>
        <div className="flex rounded-t-xl border border-border bg-surface p-4">
          <AdminSearch action="/admin/users" search={search} clearHref="/admin/users" />
        </div>
        <UserList userPage={userPage} search={search} page={page} />
      </div>
    </div>
  );
}
