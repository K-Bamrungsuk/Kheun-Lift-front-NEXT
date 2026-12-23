import { Avatar } from "@/components/ui/avatar";
import { rejectCategoryLabels } from "@/features/lifts/components/lift-reject-reason";
import { LiftStatusBadge } from "@/features/lifts/components/lift-status-badge";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { LiftVideo } from "@/features/lifts/components/lift-video";
import { formatLiftDateTime } from "@/features/lifts/format-lift-date";
import type { LiftForAdmin, ReviewProps } from "../types";
import { ReviewActions } from "./review-actions";
import { WeightClassBadge } from "./weight-class-badge";

const heading = "text-xs font-semibold uppercase tracking-widest text-accent";

export function LiftReview(props: ReviewProps) {
  const { lift } = props;
  return (
    <section className="space-y-5 p-5">
      <header className="space-y-5 border-b border-border pb-5">
        <div className="flex items-center justify-between gap-3">
          <p className={heading}>Selected lift</p>
          <LiftStatusBadge status={lift.status} />
        </div>
        <div className="flex items-center gap-3">
          <Avatar src={lift.user.profileImage} alt="" className="size-12" />
          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold">{lift.user.username}</h2>
            <p className="wrap-anywhere text-sm text-muted">{lift.user.email}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-5">
          <Fact label="Exercise">
            <span className="font-display text-xl">{lift.exercise.name}</span>
          </Fact>
          <Fact label="Load">
            <span className="font-display text-xl">
              <LiftValue lift={lift} />
            </span>
          </Fact>
          <Fact label="Weight class">
            <WeightClassBadge name={lift.weightClass.name} />
          </Fact>
          <Fact label="Submitted">
            <time dateTime={lift.createdAt} className="text-sm tabular-nums">
              {formatLiftDateTime(lift.createdAt)}
            </time>
          </Fact>
        </div>
      </header>
      {lift.videoUrl && (
        <div className="overflow-hidden rounded-lg border border-border">
          <LiftVideo lift={lift} />
        </div>
      )}
      {lift.caption && (
        <div className="space-y-1 rounded-xl border border-border bg-surface-low p-4 text-sm">
          <p className={heading}>Athlete notes</p>
          <p className="max-h-40 overflow-y-auto whitespace-pre-line wrap-anywhere">{lift.caption}</p>
        </div>
      )}
      {lift.status !== "pending" && <ReviewRecord lift={lift} />}
      {lift.deletedAt ? (
        <p className="text-sm text-muted">This lift was deleted.</p>
      ) : (
        <ReviewActions key={lift.status} {...props} />
      )}
    </section>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-1.5 text-[10px] font-medium uppercase tracking-widest text-muted">{label}</p>
      {children}
    </div>
  );
}

function ReviewRecord({ lift }: { lift: LiftForAdmin }) {
  return (
    <div className="space-y-1 rounded-xl border border-border bg-surface-low p-4 text-sm">
      <p>Reviewed by {lift.reviewer?.username ?? "Unknown"}</p>
      {lift.reviewedAt && (
        <time dateTime={lift.reviewedAt} className="block tabular-nums text-muted">
          {formatLiftDateTime(lift.reviewedAt)}
        </time>
      )}
      {lift.rejectCategory && (
        <p className="text-muted">Reason: {rejectCategoryLabels[lift.rejectCategory]}</p>
      )}
      {lift.rejectReason && (
        <p className="whitespace-pre-line wrap-anywhere text-muted">{lift.rejectReason}</p>
      )}
    </div>
  );
}
