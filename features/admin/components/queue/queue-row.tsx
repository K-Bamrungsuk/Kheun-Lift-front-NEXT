import { Avatar } from "@/components/ui/avatar";
import { LiftStatusBadge } from "@/features/lifts/components/lift-status-badge";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { formatLiftDateTime } from "@/features/lifts/format-lift-date";
import type { LiftForAdmin } from "../../types";
import { AiFlagBadge } from "../ai-flag-badge";
import { WeightClassBadge } from "@/features/lifts/components/weight-class-badge";

export const cellGrid =
  "grid min-w-0 grow gap-x-4 p-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]";

export function QueueRow({
  lift,
  showUser,
  showStatus,
  onSelect,
}: {
  lift: LiftForAdmin;
  showUser: boolean;
  showStatus: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`${cellGrid} grid-cols-2 items-center gap-y-3 text-left focus-visible:-outline-offset-2! ${lift.deletedAt ? "opacity-60" : ""}`}
    >
      <span className="flex min-w-0 items-center gap-3 max-md:col-span-2">
        {showUser && <Avatar src={lift.user.profileImage} alt="" className="size-10 lg:max-xl:hidden" />}
        <span className="min-w-0">
          {showUser && (
            <>
              <span className="block truncate text-sm font-medium">{lift.user.username}</span>
              <span className="mb-2 block truncate text-xs text-muted">{lift.user.email}</span>
            </>
          )}
          <WeightClassBadge name={lift.weightClass.name} />
        </span>
      </span>
      <span className="min-w-0">
        <span className="block font-display text-2xl leading-7">
          <LiftValue lift={lift} />
        </span>
        <span className="block font-display text-lg leading-6 text-muted">{lift.exercise.name}</span>
      </span>
      <span className="space-y-1.5">
        <time dateTime={lift.createdAt} className="block text-xs tabular-nums text-muted">
          {formatLiftDateTime(lift.createdAt)}
        </time>
        {showStatus && <LiftStatusBadge status={lift.status} />}
        <AiFlagBadge lift={lift} />
        {lift.deletedAt && (
          <span className="block text-xs tabular-nums text-muted">
            Deleted {formatLiftDateTime(lift.deletedAt)}
          </span>
        )}
      </span>
    </button>
  );
}
