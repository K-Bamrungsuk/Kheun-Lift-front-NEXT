import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import type { UpdateLiftStatusRequest } from "../../types";

const confirmText = {
  verified: {
    title: "Verify this lift?",
    confirmLabel: "Verify lift",
    effect: "It goes on the leaderboard right away. You can only revoke it later.",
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
  },
};

export function ConfirmReviewDialog({
  status,
  onConfirm,
  onCancel,
}: {
  status: UpdateLiftStatusRequest["status"];
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}) {
  const { title, confirmLabel, effect } = confirmText[status];

  return (
    <ConfirmDialog
      title={title}
      confirmLabel={confirmLabel}
      pendingLabel="Saving"
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      {effect} <strong className="text-danger">This cannot be undone.</strong>
    </ConfirmDialog>
  );
}
