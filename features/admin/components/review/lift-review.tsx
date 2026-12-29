import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { LiftFacts } from "@/features/lifts/components/lift-facts";
import { LiftRejectReason } from "@/features/lifts/components/lift-reject-reason";
import { LiftStatusBadge } from "@/features/lifts/components/lift-status-badge";
import { LiftVideo } from "@/features/lifts/components/lift-video";
import { formatLiftDateTime } from "@/features/lifts/format-lift-date";
import type { LiftForAdmin, ReviewProps } from "../../types";
import { AiCheck } from "./ai-check";
import { ReviewActions } from "./review-actions";

const heading = "text-xs font-semibold uppercase tracking-widest text-accent";
const box = "rounded-xl border border-border bg-surface-low p-4 text-sm";

export function LiftReview({ linkUser, ...props }: ReviewProps & { linkUser: boolean }) {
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
            <h2 className="truncate text-lg font-semibold">
              {linkUser ? (
                <Link
                  href={`/admin/users/${lift.userId}`}
                  className="underline decoration-border underline-offset-4 hover:text-accent focus-visible:-outline-offset-2!"
                >
                  {lift.user.username}
                </Link>
              ) : (
                lift.user.username
              )}
            </h2>
            <p className="wrap-anywhere text-sm text-muted">{lift.user.email}</p>
          </div>
        </div>
        <LiftFacts lift={lift} />
      </header>
      {lift.videoUrl && (
        <div className="overflow-hidden rounded-lg border border-border">
          <LiftVideo lift={lift} />
        </div>
      )}
      {lift.videoCheck && lift.videoCheck.status !== "skipped" && (
        <div className={`space-y-3 ${box} border-ai/40!`}>
          <p className={`flex items-center gap-2 ${heading} text-ai!`}>
            <Icon name="bot" className="size-4" />
            AI check
          </p>
          <AiCheck lift={lift} check={lift.videoCheck} />
        </div>
      )}
      {lift.caption && (
        <div className={`space-y-1 ${box}`}>
          <p className={heading}>Lifter notes</p>
          <p className="max-h-40 overflow-y-auto whitespace-pre-line wrap-anywhere">{lift.caption}</p>
        </div>
      )}
      {lift.status !== "pending" && <ReviewRecord lift={lift} />}
      {lift.deletedAt && (
        <div className="space-y-1 px-4.25 text-sm">
          <p className={heading}>Deleted</p>
          <time dateTime={lift.deletedAt} className="block tabular-nums">
            {formatLiftDateTime(lift.deletedAt)}
          </time>
        </div>
      )}
      <ReviewActions key={lift.status} {...props} />
    </section>
  );
}

function ReviewRecord({ lift }: { lift: LiftForAdmin }) {
  const reviewer = lift.videoCheck?.autoRejected ? "AI" : lift.reviewer?.username;

  const record = (
    <>
      <p>Reviewed by {reviewer ?? "Unknown"}</p>
      {lift.reviewedAt && (
        <time dateTime={lift.reviewedAt} className="block tabular-nums text-muted">
          {formatLiftDateTime(lift.reviewedAt)}
        </time>
      )}
    </>
  );

  if (lift.status === "verified") return <div className={`space-y-1 ${box}`}>{record}</div>;
  return <LiftRejectReason lift={lift}>{record}</LiftRejectReason>;
}
