import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { statusBadge } from "@/features/lifts/components/lift-status-badge";
import { aiLogsHref } from "../../queue-href";
import type { AiCheckStats, AiLogFilter } from "../../types";
import { aiFlagLabels } from "../ai-flag-badge";

export const resultCardGrid = "grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-6";
export const statsGrid = "grid gap-4 lg:grid-cols-3 lg:gap-6";

const panel = "rounded-xl border border-border bg-surface p-4 md:p-5";
const heading = "font-display text-xl leading-7";

const flagOutcomes = [
  { label: "Confirmed", color: "bg-accent" },
  { label: "False alarm", color: "bg-danger" },
  { label: "Other reason", color: "bg-silver" },
  { label: "Waiting", color: "bg-muted/30" },
];

const plural = (count: number, word: string) =>
  `${count.toLocaleString("en")} ${word}${count === 1 ? "" : "s"}`;

const formatPercent = (part: number, whole: number) =>
  whole === 0 ? "—" : `${Math.round((part / whole) * 100)}%`;

export function AiStats({ stats, outcome }: { stats: AiCheckStats; outcome: AiLogFilter }) {
  const { flagged, unflagged, autoRejected, overturned, missed, cantOpen, failed, waiting } = stats;
  const total = flagged.lifts + unflagged.lifts + autoRejected + cantOpen + failed + waiting;

  const isFlaggedReviewed = flagged.rejected + flagged.verified > 0;

  const results = [
    {
      label: "Flagged",
      count: flagged.lifts,
      detail: isFlaggedReviewed
        ? `${flagged.rejected.toLocaleString("en")}\u00a0rejected · ${flagged.verified.toLocaleString("en")}\u00a0verified`
        : `${flagged.pending.toLocaleString("en")} waiting for an admin`,
      glyph: <Icon name="flag" className="size-4" />,
      card: "border-warning/30 bg-warning/10",
      color: "text-warning",
    },
    {
      label: "No flags",
      count: unflagged.lifts,
      detail: plural(missed, "missed problem"),
      glyph: <Icon name="eye" className="size-4" />,
      card: "border-border bg-surface",
      color: "text-silver",
    },
    {
      label: "Auto-rejected",
      count: autoRejected,
      detail: `${overturned.toLocaleString("en")} may be wrong`,
      glyph: statusBadge.rejected.glyph,
      card: "border-danger/30 bg-danger/10",
      color: "text-danger",
    },
    {
      label: "Couldn't open",
      count: cantOpen,
      detail: "Private, unlisted or deleted",
      glyph: <Icon name="eyeOff" className="size-4" />,
      card: "border-border bg-surface",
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
          <span className="font-semibold text-accent">View</span>
        </RejectedCallsLink>
      )}
      <div className="space-y-2">
        <p className="text-sm tabular-nums text-muted">
          <span className="font-semibold text-foreground">{plural(total, "lift")}</span>
          {waiting > 0 && ` · ${waiting.toLocaleString("en")} waiting`}
          {failed > 0 && ` · ${failed.toLocaleString("en")} stopped by errors`}
        </p>
        <ul className={resultCardGrid}>
          {results.map(({ label, count, detail, glyph, card, color }) => (
            <li key={label} className={`rounded-xl border p-4 md:p-5 ${card}`}>
              <p className="flex items-center gap-2 text-sm font-medium">
                <span className={`grid size-4 shrink-0 place-items-center leading-none ${color}`}>{glyph}</span>
                {label}
              </p>
              <p className="mt-2 flex items-baseline justify-between gap-2 tabular-nums">
                <span className="font-display text-3xl leading-9">{count.toLocaleString("en")}</span>
                <span className="text-sm text-muted">{formatPercent(count, total)}</span>
              </p>
              <p className="mt-1 text-xs tabular-nums text-muted">{detail}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className={statsGrid}>
        <FlagAccuracy flags={stats.flags} />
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

function FlagAccuracy({ flags }: { flags: AiCheckStats["flags"] }) {
  const mostLifts = Math.max(...flags.map(({ lifts }) => lifts));

  return (
    <section className={`${panel} lg:col-span-2`}>
      <h2 className={heading}>Flag accuracy</h2>
      <p className="text-sm text-muted">An estimate: how often an admin agreed with the flag.</p>
      {flags.length === 0 && <p className="mt-4 text-sm">No flagged lifts yet.</p>}
      {flags.length > 0 && (
        <>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            {flagOutcomes.map(({ label, color }) => (
              <li key={label} className="flex items-center gap-1.5">
                <span className={`size-2.5 rounded-xs ${color}`} />
                {label}
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-4">
            {flags.map(({ flag, lifts, verified, rejected, confirmed, pending }) => {
              const otherReason = rejected - confirmed;
              const counts = [confirmed, verified, otherReason, pending];

              return (
                <li
                  key={flag}
                  className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 md:grid-cols-[8rem_3rem_minmax(0,1fr)]"
                >
                  <p className="text-sm font-medium leading-6">{aiFlagLabels[flag]}</p>
                  <p className="text-right font-display text-xl leading-6 tabular-nums">
                    {formatPercent(confirmed, confirmed + verified)}
                  </p>
                  <div className="max-md:col-span-2">
                    <div className="my-1.5 flex h-3 gap-0.5">
                      {flagOutcomes.map(({ label, color }, index) => (
                        counts[index] > 0 && (
                          <div
                            key={label}
                            className={`rounded-xs ${color}`}
                            style={{ width: `${(counts[index] / mostLifts) * 100}%` }}
                          />
                        )
                      ))}
                    </div>
                    <p className="text-xs tabular-nums text-muted">
                      {plural(lifts, "lift")} · {confirmed.toLocaleString("en")} confirmed ·{" "}
                      {plural(verified, "false alarm")}
                      {otherReason > 0 && ` · ${otherReason.toLocaleString("en")} other`}
                      {pending > 0 && ` · ${pending.toLocaleString("en")} waiting`}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}

function MissedOrUnclear({ stats: { missed, unflagged, unclear } }: { stats: AiCheckStats }) {
  return (
    <section className={panel}>
      <h2 className={heading}>Missed or unclear</h2>
      <div className="mt-3">
        <CountRow label="Missed problems" part={missed} whole={unflagged.verified + unflagged.rejected} />
        <p className="mt-2 text-xs text-muted">
          Reviewed lifts with no flag that an admin rejected for something the AI can flag.
        </p>
      </div>
      <h3 className="mt-5 text-sm font-medium">AI couldn&apos;t tell</h3>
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
          {part.toLocaleString("en")} of {whole.toLocaleString("en")}
        </span>
        <span className="text-right font-display text-xl leading-6 text-foreground">{formatPercent(part, whole)}</span>
      </p>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-background">
        <div className="h-full rounded-full bg-silver" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
