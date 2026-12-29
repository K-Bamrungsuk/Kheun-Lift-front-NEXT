import { statusBadge } from "@/features/lifts/components/lift-status-badge";
import { liftStatusSchema } from "@/features/lifts/types";
import { isLiftFiltered } from "../../filter-groups";
import type { AdminLiftParams, LiftPageForAdmin } from "../../types";
import { FilterLink } from "../filter-link";

export const statusCardGrid = "grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4";

const descriptions = {
  pending: "Waiting for you",
  verified: "On the leaderboard",
  rejected: "Not approved",
  revoked: "Taken off the leaderboard",
};

export function StatusCards({
  counts,
  params,
}: {
  counts: LiftPageForAdmin["counts"];
  params: AdminLiftParams;
}) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const filtered = isLiftFiltered(params);
  const noun = total === 1 ? "lift" : "lifts";
  const nonePending = filtered ? "No matches" : "All caught up";

  return (
    <div className="space-y-3">
      <p className="text-sm leading-6 text-muted">
        <span className="font-display text-xl leading-none tabular-nums text-foreground">{total.toLocaleString("en")}</span>{" "}
        {noun} {filtered ? (total === 1 ? "matches" : "match") : "in total"}
      </p>
      <div className={statusCardGrid}>
        {liftStatusSchema.options.map((status) => {
          const { color, glyph } = statusBadge[status];
          const count = counts[status];
          const percent = total === 0 ? 0 : (count / total) * 100;
          const hasPending = status === "pending" && count > 0;

          return (
            <FilterLink
              key={status}
              changes={{ status }}
              className={`rounded-xl border bg-surface p-3 transition-colors hover:bg-surface-high md:p-4 ${hasPending ? "border-accent/60" : "border-border"}`}
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted md:tracking-widest">
                <span className={`grid size-8 shrink-0 place-items-center rounded-full bg-current/10 text-base ${color}`}>
                  {glyph}
                </span>
                {status}
              </span>
              <span className="mt-3 block font-display text-4xl leading-9 tabular-nums">
                {count.toLocaleString("en")}
              </span>
              <span className="mt-1 flex h-5 items-baseline gap-1.5 text-sm text-muted">
                <span className="font-display text-lg leading-none tabular-nums">
                  {percent.toFixed(2)}%
                </span>
                of {filtered ? "matches" : "total"}
              </span>
              <span className={`mt-3 block h-1.5 overflow-hidden rounded-full bg-background ${color}`}>
                <span className="block h-full rounded-full bg-current" style={{ width: `${percent}%` }} />
              </span>
              <span className="mt-2 block truncate text-sm text-muted max-md:hidden">
                {status === "pending" && count === 0 ? nonePending : descriptions[status]}
              </span>
            </FilterLink>
          );
        })}
      </div>
    </div>
  );
}
