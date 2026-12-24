import { Avatar } from "@/components/ui/avatar";
import type { UserForAdmin } from "../../types";
import { WeightClassBadge } from "../weight-class-badge";

export const adminBadge = (
  <span className="rounded border border-accent/40 bg-accent/10 px-1.5 text-[10px] font-semibold tracking-widest text-accent">
    ADMIN
  </span>
);

export function UserSummary({ user }: { user: UserForAdmin }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar src={user.profileImage} alt="" className="size-12" />
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate text-base font-semibold">{user.username}</span>
          {user.role === "admin" && adminBadge}
        </div>
        <p className="truncate text-xs text-muted">{user.email}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs tabular-nums text-muted">
          ID {user.id}
          <WeightClassBadge name={user.weightClass?.name} />
        </div>
      </div>
    </div>
  );
}
