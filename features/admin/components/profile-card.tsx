import { Avatar } from "@/components/ui/avatar";
import { formatLiftDate } from "@/features/lifts/format-lift-date";
import type { User } from "@/features/users/types";
import { AdminBadge } from "./admin-badge";
import { Fact } from "@/components/ui/fact";

export function ProfileCard({
  user,
  label,
  avatar,
  children,
}: {
  user: Pick<User, "id" | "username" | "email" | "role" | "profileImage" | "createdAt">;
  label: string;
  avatar?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="rounded-xl bg-surface p-5 md:p-6">
      <div className="flex items-center gap-4">
        {avatar ?? <Avatar src={user.profileImage} alt="" className="size-16" />}
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-widest text-muted">{label}</p>
          <div className="mt-1 flex items-center gap-2">
            <h1 className="truncate font-sans! text-xl font-semibold">{user.username}</h1>
            {user.role === "admin" && <AdminBadge />}
          </div>
          <p className="truncate text-sm text-muted">{user.email}</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 sm:gap-x-10 gap-y-4 border-t border-border pt-5">
        <Fact label="User ID">
          <span className="font-display text-xl tabular-nums">{user.id}</span>
        </Fact>
        {children}
        <Fact label="Joined">
          <time dateTime={user.createdAt} className="text-sm tabular-nums">
            {formatLiftDate(user.createdAt)}
          </time>
        </Fact>
      </div>
    </section>
  );
}
