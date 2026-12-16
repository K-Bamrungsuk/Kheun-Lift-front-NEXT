"use client";

import { useState } from "react";
import { matchesStatusFilter } from "../matches-status-filter";
import type { Lift, StatusFilter } from "../types";
import { LiftRow } from "./lift-row";
import { LiftStatusFilter } from "./lift-status-filter";

export function LiftLedger({
  lifts,
  isOwner,
  empty = "No lifts yet. Log your first one.",
}: {
  lifts: Lift[];
  isOwner: boolean;
  empty?: string;
}) {
  const [filter, setFilter] = useState<StatusFilter>("all");
  const showFilter = isOwner && lifts.length > 0;
  const shown = lifts.filter((lift) => matchesStatusFilter(lift, filter));
  const emptyMessage = lifts.length === 0 ? empty : `No ${filter} lifts.`;

  return (
    <section
      id="lift-ledger"
      aria-labelledby="lift-ledger-title"
      className={showFilter ? "min-h-104 space-y-3" : "space-y-3"}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="lift-ledger-title"
          className="text-xs font-semibold uppercase tracking-widest text-muted"
        >
          Lift ledger
        </h2>
        {showFilter ? (
          <LiftStatusFilter lifts={lifts} value={filter} onChange={setFilter} />
        ) : (
          <span className="text-xs text-muted tabular-nums">
            {lifts.length} {lifts.length === 1 ? "entry" : "entries"}
          </span>
        )}
      </div>
      {shown.length === 0 ? (
        <p className="rounded-xl bg-surface p-5 text-sm text-muted">{emptyMessage}</p>
      ) : (
        <ul className="grid gap-2">
          {shown.map((lift) => (
            <li key={lift.id}>
              <LiftRow lift={lift} isOwner={isOwner} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
