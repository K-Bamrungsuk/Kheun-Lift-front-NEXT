import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import type { UpdateLiftStatusRequest } from "../../types";

const confirmText: Record<
  UpdateLiftStatusRequest["status"],
  { title: string; confirmLabel: string; effect: string; retiredEffect?: string }
> = {
  verified: {
    title: "Verify this lift?",
    confirmLabel: "Verify lift",
    effect: "It goes on the leaderboard right away. You can only revoke it later.",
    retiredEffect:
      "It stays off the leaderboard because the lifter changed weight class. You can only revoke it later.",
  },
  rejected: {
    title: "Reject this lift?",
    confirmLabel: "Reject lift",
    effect: "The lifter has to submit it as a new lift.",
  },
  revoked: {
    title: "Revoke this lift?",
    confirmLabel: "Revoke lift",
    effect: "It leaves the leaderboard and the lifter has to submit it as a new lift.",
    retiredEffect: "The lifter has to submit it as a new lift.",
  },
};

export function ConfirmReviewDialog({
  status,
  retired,
  onConfirm,
  onCancel,
}: {
  status: UpdateLiftStatusRequest["status"];
  retired: boolean;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}) {
  const { title, confirmLabel, effect, retiredEffect } = confirmText[status];

  return (
    <ConfirmDialog
      title={title}
      confirmLabel={confirmLabel}
      pendingLabel="Saving"
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      {retired && retiredEffect ? retiredEffect : effect}{" "}
      <strong className="text-danger">This cannot be undone.</strong>
    </ConfirmDialog>
  );
}
