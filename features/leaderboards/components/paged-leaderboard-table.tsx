"use client";

import { useRef, useState } from "react";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { errorMessage } from "@/lib/api";
import { getLeaderboardPage } from "../api";
import type { LeaderboardEntry } from "../types";
import { LeaderboardTable } from "./leaderboard-table";

const PAGE_SIZE = 100;

const pagerButton =
  "min-h-11 rounded-xl border border-border bg-surface-low px-3 text-sm transition-colors hover:bg-surface-high disabled:opacity-40";

export function PagedLeaderboardTable({
  initialEntries,
  total,
  exerciseId,
  gender,
  weightClassId,
  meId,
  caption,
}: {
  initialEntries: LeaderboardEntry[];
  total: number;
  exerciseId: number;
  gender: string;
  weightClassId?: string;
  meId: number;
  caption: string;
}) {
  const [fetched, setFetched] = useState<{ page: number; entries: LeaderboardEntry[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const page = fetched?.page ?? 1;
  const entries = fetched?.entries ?? initialEntries;
  const pageCount = Math.ceil(total / PAGE_SIZE);

  async function goTo(next: number) {
    if (loading) return;
    setError(null);
    if (next === 1) {
      setFetched(null);
      top.current?.scrollIntoView();
      return;
    }
    setLoading(true);
    try {
      setFetched({ page: next, entries: await getLeaderboardPage({ exerciseId, weightClassId, gender, page: next }) });
      top.current?.scrollIntoView();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div ref={top} className="scroll-mt-24 space-y-3">
      <LeaderboardTable entries={entries} meId={meId} caption={caption} />
      {pageCount > 1 && (
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => goTo(page - 1)}
            className={pagerButton}
          >
            <span aria-hidden="true">‹</span> Prev
          </button>
          <p aria-live="polite" className="text-sm text-muted">
            Page {page} of {pageCount}
          </p>
          <button
            type="button"
            disabled={page >= pageCount}
            onClick={() => goTo(page + 1)}
            className={pagerButton}
          >
            Next <span aria-hidden="true">›</span>
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
      {loading && <WorkingOverlay label="Loading" />}
    </div>
  );
}
