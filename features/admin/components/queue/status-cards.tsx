import { statusBadge } from "@/features/lifts/components/lift-status-badge";
import { liftStatusSchema } from "@/features/lifts/types";
import type { LiftPageForAdmin } from "../../types";
import { StatCard, statCardGrid } from "../stat-card";

const descriptions = {
  pending: "Waiting for you",
  verified: "On the leaderboard",
  rejected: "Not approved",
  revoked: "Taken off the leaderboard",
};

export function StatusCards({ counts }: { counts: LiftPageForAdmin["counts"] }) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="space-y-3">
      <p className="text-sm leading-6 text-muted">
        <span className="font-display text-xl leading-none tabular-nums text-foreground">{total.toLocaleString("en")}</span>{" "}
        {total === 1 ? "lift" : "lifts"} in total
      </p>
      <div className={statCardGrid}>
        {liftStatusSchema.options.map((status) => (
          <StatCard
            key={status}
            {...statusBadge[status]}
            label={status}
            count={counts[status]}
            total={total}
            highlighted={status === "pending" && counts.pending > 0}
          >
            <span className="mt-2 block truncate text-sm text-muted max-md:hidden">
              {status === "pending" && counts.pending === 0 ? "All caught up" : descriptions[status]}
            </span>
          </StatCard>
        ))}
      </div>
    </div>
  );
}
