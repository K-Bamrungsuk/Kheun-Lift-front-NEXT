import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { LiftRecord } from "../types";

export function LiftReviewNotice({ lifts }: { lifts: LiftRecord[] }) {
  const pending = lifts.filter((lift) => lift.status === "pending").length;
  const rejected = lifts.filter((lift) => lift.status === "rejected").length;
  if (pending === 0 && rejected === 0) return null;

  return (
    <Link
      href="/profile#recent-activity"
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-[13px] text-muted transition-colors hover:text-foreground"
    >
      <Icon name="clock" className="size-[18px] text-accent" />
      <span>
        {pending > 0 && (
          <>
            <b className="font-semibold text-foreground">{pending}</b> in review
          </>
        )}
        {pending > 0 && rejected > 0 && " · "}
        {rejected > 0 && <span className="text-danger">{rejected} rejected</span>}
      </span>
      <Icon name="arrowRight" className="size-4" />
    </Link>
  );
}
