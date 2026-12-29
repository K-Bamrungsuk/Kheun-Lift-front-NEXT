import Link from "next/link";
import { formatLiftDate } from "@/features/lifts/format-lift-date";
import { userListHref } from "../../queue-href";
import { liftCountKeySchema, type AdminUserParams, type UserPageForAdmin } from "../../types";
import { countBadge } from "./count-badge";
import { Pagination } from "../pagination";
import { UserSummary } from "./user-summary";

const rowGrid = "lg:grid lg:grid-cols-[minmax(0,1fr)_repeat(5,6rem)_7rem] lg:items-center lg:gap-x-3";

export function UserList({
  userPage: { users, total, pageSize },
  params,
}: {
  userPage: UserPageForAdmin;
  params: AdminUserParams & { page: number };
}) {
  return (
    <div className="overflow-hidden rounded-b-xl border border-t-0 border-border bg-surface transition-opacity in-data-pending:opacity-50">
      <div className={`${rowGrid} border-b border-border bg-surface-low px-4 py-4 text-xs font-medium uppercase tracking-widest text-muted max-lg:hidden`}>
        <span>Lifter</span>
        {liftCountKeySchema.options.map((key) => (
          <span key={key} className={`flex items-center justify-center gap-1.5 ${countBadge[key].color}`}>
            <span className="grid size-4 place-items-center leading-none">{countBadge[key].glyph}</span>
            {key}
          </span>
        ))}
        <span className="text-right">Joined</span>
      </div>
      <ul className="divide-y divide-border">
        {users.map((user) => (
          <li key={user.id}>
            <Link
              href={`/admin/users/${user.id}`}
              className={`${rowGrid} block space-y-3 p-4 transition-colors hover:bg-surface-high focus-visible:-outline-offset-2! lg:space-y-0`}
            >
              <UserSummary user={user} />
              <span className="flex flex-wrap gap-x-5 lg:contents">
                {liftCountKeySchema.options.map((key) => (
                  <span
                    key={key}
                    className={`flex items-center gap-1.5 lg:justify-center ${countBadge[key].color} ${user.liftCounts[key] === 0 ? "opacity-40" : ""}`}
                  >
                    <span className="lg:hidden">{countBadge[key].glyph}</span>
                    <span className="font-display text-xl tabular-nums">
                      {user.liftCounts[key].toLocaleString("en")}
                    </span>
                  </span>
                ))}
              </span>
              <span className="block text-xs tabular-nums text-muted lg:text-right">
                <span className="lg:hidden">Joined </span>
                <time dateTime={user.createdAt}>{formatLiftDate(user.createdAt)}</time>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {total === 0 && <p className="p-5 text-sm text-muted">No lifters match.</p>}
      {users.length > 0 && (
        <Pagination
          page={params.page}
          pageSize={pageSize}
          total={total}
          href={(next) => userListHref({ ...params, page: next })}
        />
      )}
    </div>
  );
}
