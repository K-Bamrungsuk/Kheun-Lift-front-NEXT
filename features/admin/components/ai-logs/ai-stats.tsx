import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { statusBadge } from "@/features/lifts/components/lift-status-badge";
import { aiLogsHref } from "../../queue-href";
import type { AiCheckStats, AiLogFilter } from "../../types";
import { aiFlagLabels } from "../ai-flag-badge";
import { StatCard, statCardGrid } from "../stat-card";

export const statsGrid = "grid gap-4 lg:grid-cols-3 lg:gap-6";

const panel = "rounded-xl border border-border bg-surface p-4 md:p-5";
const heading = "font-display text-xl leading-7";

const minLiftsForPercent = 10;

const formatCount = (count: number) => count.toLocaleString("en");

const plural = (count: number, word: string) =>
  `${formatCount(count)} ${word}${count === 1 ? "" : "s"}`;

const formatPercent = (part: number, whole: number) =>
  whole < minLiftsForPercent ? "—" : `${Math.round((part / whole) * 100)}%`;

export function AiStats({ stats, outcome }: { stats: AiCheckStats; outcome: AiLogFilter }) {
  const { flagged, unflagged, autoRejected, overturned, missed, cantOpen, failed, waiting } = stats;
  const total = flagged.lifts + unflagged.lifts + autoRejected + cantOpen + failed + waiting;

  const isFlaggedReviewed = flagged.rejected + flagged.verified > 0;

  const results = [
    {
      label: "Flagged",
      count: flagged.lifts,
      detail: isFlaggedReviewed
        ? `${formatCount(flagged.rejected)}\u00a0rejected · ${formatCount(flagged.verified)}\u00a0verified`
        : `${formatCount(flagged.pending)} waiting for an admin`,
      glyph: <Icon name="flag" className="size-4" />,
      color: "text-ai",
    },
    {
      label: "No flags",
      count: unflagged.lifts,
      detail: plural(missed, "missed problem"),
      glyph: <Icon name="eye" className="size-4" />,
      color: "text-silver",
    },
    {
      label: "Auto-rejected",
      count: autoRejected,
      detail: `${formatCount(overturned)} may be wrong`,
      glyph: statusBadge.rejected.glyph,
      color: "text-danger",
    },
    {
      label: "Couldn't open",
      count: cantOpen,
      detail: "Private, unlisted or deleted",
      glyph: <Icon name="eyeOff" className="size-4" />,
      color: "text-muted",
    },
  ];

  return (
    <div className="space-y-4 lg:space-y-6">
      {overturned > 0 && (
        <RejectedCallsLink outcome={outcome}>
          <Icon name="alert" className="size-5 shrink-0 text-danger" />
          <span className="min-w-0 flex-1">
            <span className="font-semibold">{plural(overturned, "automatic rejection")} may be wrong.</span>{" "}
            {overturned === 1 ? "Check the clip." : "Check the clips."}
          </span>
          <span className="font-semibold text-muted">View</span>
        </RejectedCallsLink>
      )}
      <div className="space-y-3">
        <p className="text-sm leading-6 tabular-nums text-muted">
          <span className="font-display text-xl leading-none text-foreground">{formatCount(total)}</span>{" "}
          {total === 1 ? "lift" : "lifts"} in total
          {waiting > 0 && ` · ${formatCount(waiting)} waiting`}
          {failed > 0 && ` · ${formatCount(failed)} stopped by errors`}
        </p>
        <div className={statCardGrid}>
          {results.map(({ detail, ...card }) => (
            <StatCard key={card.label} {...card} total={total}>
              <span className="mt-2 block text-xs tabular-nums text-muted md:text-sm">{detail}</span>
            </StatCard>
          ))}
        </div>
      </div>
      <div className={statsGrid}>
        <AdminAgreement flags={stats.flags} />
        <MissedOrUnclear stats={stats} />
      </div>
    </div>
  );
}

function RejectedCallsLink({ outcome, children }: { outcome: AiLogFilter; children: React.ReactNode }) {
  const className =
    "flex min-h-11 items-center gap-3 rounded-xl border border-danger/60 bg-danger/10 p-4 text-sm transition-colors hover:bg-danger/20";

  if (outcome === "auto_rejected") {
    return (
      <a href="#ai-calls" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={`${aiLogsHref({ outcome: "auto_rejected" })}#ai-calls`} replace className={className}>
      {children}
    </Link>
  );
}

function AdminAgreement({ flags }: { flags: AiCheckStats["flags"] }) {
  return (
    <section className={`${panel} lg:col-span-2`}>
      <h2 className={heading}>Admin agreement</h2>
      <p className="text-sm text-muted">When AI flags a lift, how often does an admin agree?</p>
      {flags.length === 0 && <p className="mt-4 text-sm">No flagged lifts yet.</p>}
      <ul className="mt-5 space-y-4">
        {flags.map(({ flag, lifts, verified, rejected, confirmed, pending }) => {
          const decided = confirmed + verified;
          const hasPercent = decided >= minLiftsForPercent;
          const otherReason = rejected - confirmed;

          return (
            <li
              key={flag}
              className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 md:grid-cols-[8rem_11rem_minmax(0,1fr)]"
            >
              <p className="text-sm font-medium leading-6">{aiFlagLabels[flag]}</p>
              <p className="text-sm leading-6 tabular-nums max-md:text-right">
                {hasPercent ? `${formatPercent(confirmed, decided)} agreed` : "Not enough to count yet"}
              </p>
              <div className="max-md:col-span-2">
                <div className="my-1.5 h-3 overflow-hidden rounded-full bg-background">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: hasPercent ? `${(confirmed / decided) * 100}%` : 0 }}
                  />
                </div>
                <p className="text-xs tabular-nums text-muted">
                  {formatCount(confirmed)} agreed · {formatCount(verified)} disagreed
                  {otherReason > 0 && ` · ${formatCount(otherReason)} rejected for another reason`}
                  {pending > 0 && ` · ${formatCount(pending)} waiting`}
                  {` · ${plural(lifts, "lift")}`}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function MissedOrUnclear({ stats: { missed, unflagged, unclear } }: { stats: AiCheckStats }) {
  return (
    <section className={panel}>
      <h2 className={heading}>Problems AI didn&apos;t flag</h2>
      <div className="mt-3">
        <CountRow label="Missed problems" part={missed} whole={unflagged.verified + unflagged.rejected} />
        <p className="mt-2 text-xs text-muted">
          Reviewed lifts with no flag that an admin rejected for something the AI can flag.
        </p>
      </div>
      <h2 className={`${heading} mt-5`}>What AI couldn&apos;t see</h2>
      <div className="mt-2 space-y-3 text-muted">
        <CountRow label="Weight" part={unclear.weight} whole={unclear.outOf} />
        <CountRow label="Reps" part={unclear.reps} whole={unclear.outOf} />
        <CountRow label="Exercise" part={unclear.exercise} whole={unclear.outOf} />
        <CountRow label="Spotter touch" part={unclear.spotterTouch} whole={unclear.outOf} />
      </div>
    </section>
  );
}

function CountRow({ label, part, whole }: { label: string; part: number; whole: number }) {
  const width = whole === 0 ? 0 : (part / whole) * 100;

  return (
    <div>
      <p className="grid grid-cols-[minmax(0,1fr)_auto_3rem] items-baseline gap-x-3 text-sm tabular-nums">
        {label}
        <span className="text-xs text-muted">
          {formatCount(part)} of {formatCount(whole)}
        </span>
        <span className="text-right font-display text-xl leading-6 text-foreground">{formatPercent(part, whole)}</span>
      </p>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-background">
        <div className="h-full rounded-full bg-silver" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
