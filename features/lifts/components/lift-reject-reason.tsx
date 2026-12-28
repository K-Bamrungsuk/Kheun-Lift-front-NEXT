import type { Lift, RejectCategory } from "../types";
import { statusBadge } from "./lift-status-badge";

export const rejectCategoryLabels = {
  range_of_motion: "Range of motion",
  lockout: "Lockout",
  spotter_help: "Spotter help",
  log_mismatch: "Log doesn't match the video",
  video_problem: "Video problem",
  other: "Other",
} satisfies Record<RejectCategory, string>;

export function LiftRejectReason({ lift }: { lift: Lift }) {
  if (lift.status !== "rejected" && lift.status !== "revoked") return null;

  const border = lift.status === "rejected" ? "border-danger/50" : "border-warning/50";

  return (
    <div className={`space-y-1 rounded-xl border bg-surface-low p-4 text-sm ${border}`}>
      <p className={`font-semibold ${statusBadge[lift.status].color}`}>
        {lift.status === "rejected"
          ? "This lift was not verified."
          : "This lift was removed from the leaderboard."}
      </p>
      {lift.rejectCategory && (
        <p className="text-muted">
          Reason: {rejectCategoryLabels[lift.rejectCategory]}
        </p>
      )}
      {lift.rejectReason && (
        <p className="whitespace-pre-line wrap-anywhere text-muted">
          {lift.rejectReason}
        </p>
      )}
      <p className="text-muted">Log a new lift to try again.</p>
    </div>
  );
}
