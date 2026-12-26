"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { matchesStatusFilter } from "../matches-status-filter";
import type { Lift, StatusFilter } from "../types";
import { LiftRow } from "./lift-row";
import { LiftStatusFilter } from "./lift-status-filter";

export function LiftLedger({
  lifts,
  isOwner,
}: {
  lifts: Lift[];
  isOwner: boolean;
}) {
  const [filter, setFilter] = useState<StatusFilter>("all");
  const shown = lifts.filter((lift) => matchesStatusFilter(lift, filter));
  const noLifts = isOwner ? "No lifts yet. Log your first one." : "No verified lifts yet.";
  const emptyMessage = lifts.length === 0 ? noLifts : `No ${filter} lifts.`;

  return (
    <section
      id="lift-ledger"
      className={isOwner && lifts.length > 0 ? "min-h-111 space-y-3 xl:min-h-104" : "space-y-3"}
    >
      <SectionHeader title="Lift ledger">
        {isOwner ? (
          <LiftStatusFilter lifts={lifts} value={filter} onChange={setFilter} />
        ) : (
          <span className="text-xs text-muted tabular-nums">
            {lifts.length} {lifts.length === 1 ? "entry" : "entries"}
          </span>
        )}
      </SectionHeader>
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
