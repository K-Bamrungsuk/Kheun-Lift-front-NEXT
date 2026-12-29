"use client";

import { useState } from "react";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { useSubmit } from "@/hooks/use-submit";
import { updateLiftStatus } from "../../api";
import { RejectLiftForm } from "../../forms/reject-lift-form";
import type { ActionProps, LiftForAdmin, ReviewProps, UpdateLiftStatusRequest } from "../../types";
import { ConfirmReviewDialog } from "./confirm-review-dialog";

type Review = Omit<UpdateLiftStatusRequest, "currentStatus">;

export function ReviewActions({
  lift,
  rejecting,
  onReviewed,
  onReload,
  onRejectingChange,
}: ReviewProps) {
  const { error, pending, setReview, confirmDialog, isPending, canReview } = useReview(lift, onReviewed);
  if (!canReview) return null;

  return (
    <div className="space-y-3">
      {rejecting ? (
        <RejectLiftForm
          submitLabel={isPending ? "Reject lift" : "Revoke lift"}
          pending={pending}
          onSubmit={(category, reason) =>
            setReview({ status: isPending ? "rejected" : "revoked", category, reason })
          }
          onCancel={() => onRejectingChange(false)}
        />
      ) : (
        <div className="space-y-2">
          {isPending && (
            <button
              type="button"
              disabled={pending}
              onClick={() => setReview({ status: "verified" })}
              className="min-h-12 w-full cursor-pointer rounded-xl bg-accent px-4 font-semibold text-background transition-colors hover:bg-accent/80 disabled:pointer-events-none disabled:opacity-60"
            >
              Verify lift
            </button>
          )}
          <button
            type="button"
            disabled={pending}
            onClick={() => onRejectingChange(true)}
            className="min-h-12 w-full rounded-xl border border-danger/50 px-4 font-semibold text-danger transition-colors hover:bg-surface-high disabled:opacity-60"
          >
            {isPending ? "Reject lift" : "Revoke lift"}
          </button>
        </div>
      )}
      {confirmDialog}
      {error && <ReviewError error={error} onReload={onReload} />}
      {pending && <WorkingOverlay label="Saving" />}
    </div>
  );
}

export function QuickActions({
  lift,
  onReviewed,
  onReload,
  onReject,
}: ActionProps & { onReject: () => void }) {
  const { error, pending, setReview, confirmDialog, isPending, canReview } = useReview(lift, onReviewed);
  if (!canReview) return null;

  return (
    <div className="space-y-2">
      <div className="flex justify-end gap-2">
        {isPending && (
          <button
            type="button"
            disabled={pending}
            onClick={() => setReview({ status: "verified" })}
            className="min-h-11 rounded-lg border border-accent/50 bg-accent/10 px-3 text-sm text-accent transition-colors hover:bg-accent/20 disabled:opacity-60"
          >
            Verify
          </button>
        )}
        <button
          type="button"
          disabled={pending}
          onClick={onReject}
          className="min-h-11 rounded-lg border border-danger/50 px-3 text-sm text-danger transition-colors hover:bg-danger/10 disabled:opacity-60"
        >
          {isPending ? "Reject" : "Revoke"}
        </button>
      </div>
      {confirmDialog}
      {error && <ReviewError error={error} onReload={onReload} />}
      {pending && <WorkingOverlay label="Saving" />}
    </div>
  );
}

function useReview(lift: LiftForAdmin, onReviewed: (lift: LiftForAdmin) => void) {
  const { error, pending, run } = useSubmit();
  const [review, setReview] = useState<Review | null>(null);
  const isPending = lift.status === "pending";
  const canReview = !lift.deletedAt && (isPending || lift.status === "verified");

  // Closes before saving, so an error shows next to its "Reload list" button.
  async function save(body: Review) {
    setReview(null);
    await run(async () => {
      onReviewed(await updateLiftStatus(lift.id, { currentStatus: lift.status, ...body }));
    });
  }

  const confirmDialog = review && (
    <ConfirmReviewDialog
      status={review.status}
      retired={Boolean(lift.retiredAt)}
      onConfirm={() => save(review)}
      onCancel={() => setReview(null)}
    />
  );

  return { error, pending, setReview, confirmDialog, isPending, canReview };
}

function ReviewError({ error, onReload }: { error: string; onReload: () => void }) {
  return (
    <div className="space-y-2 text-sm">
      <p className="text-danger">{error}</p>
      <button
        type="button"
        onClick={onReload}
        className="min-h-11 rounded-xl border border-border px-4 text-muted transition-colors hover:bg-surface-high"
      >
        Reload list
      </button>
    </div>
  );
}
