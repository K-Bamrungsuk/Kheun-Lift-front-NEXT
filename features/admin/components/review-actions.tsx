"use client";

import { WorkingOverlay } from "@/components/ui/working-overlay";
import { useSubmit } from "@/hooks/use-submit";
import { updateLiftStatus } from "../api";
import { RejectLiftForm } from "../forms/reject-lift-form";
import type { ActionProps, LiftForAdmin, ReviewProps, UpdateLiftStatusRequest } from "../types";

export function ReviewActions({
  lift,
  rejecting,
  onReviewed,
  onReload,
  onRejectingChange,
}: ReviewProps) {
  const { error, pending, review, isPending, canReview } = useReview(lift, onReviewed);
  if (!canReview) return null;

  return (
    <div className="space-y-3">
      {rejecting ? (
        <RejectLiftForm
          submitLabel={isPending ? "Reject lift" : "Revoke lift"}
          pending={pending}
          onSubmit={(category, reason) =>
            review({ status: isPending ? "rejected" : "revoked", category, reason })
          }
          onCancel={() => onRejectingChange(false)}
        />
      ) : (
        <div className="space-y-2">
          {isPending && (
            <button
              type="button"
              disabled={pending}
              onClick={() => review({ status: "verified" })}
              className="min-h-12 w-full rounded-xl bg-accent px-4 font-semibold text-background disabled:opacity-60"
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
  const { error, pending, review, isPending, canReview } = useReview(lift, onReviewed);
  if (!canReview) return null;

  return (
    <div className="space-y-2">
      <div className="flex justify-end gap-2">
        {isPending && (
          <button
            type="button"
            disabled={pending}
            onClick={() => review({ status: "verified" })}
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
      {error && <ReviewError error={error} onReload={onReload} />}
      {pending && <WorkingOverlay label="Saving" />}
    </div>
  );
}

function useReview(lift: LiftForAdmin, onReviewed: (lift: LiftForAdmin) => void) {
  const { error, pending, run } = useSubmit();
  const isPending = lift.status === "pending";
  const canReview = isPending || lift.status === "verified";

  function review(body: Omit<UpdateLiftStatusRequest, "currentStatus">) {
    run(async () => {
      onReviewed(await updateLiftStatus(lift.id, { currentStatus: lift.status, ...body }));
    });
  }

  return { error, pending, review, isPending, canReview };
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
