"use client";

import { useLayoutEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { aiLogsHref } from "../../queue-href";
import type { AiLogPage, AiLogParams, LiftForAdmin } from "../../types";
import { Pagination } from "../pagination";
import { ReviewPanel } from "../review/review-panel";
import { AiLogRow, logGrid } from "./ai-log-row";

export function AiLogList({
  logPage: { logs, total, pageSize },
  params,
}: {
  logPage: AiLogPage;
  params: AiLogParams & { page: number };
}) {
  const router = useRouter();
  const [selection, setSelection] = useState<{ id: number; rejecting: boolean } | null>(null);
  const selected = logs.find((log) => log.id === selection?.id);

  useLayoutEffect(() => () => setSelection(null), []);

  function handleReviewed(lift: LiftForAdmin) {
    toast.success(`Lift ${lift.status}`);
    router.refresh();
  }

  function handleReload() {
    setSelection(null);
    router.refresh();
  }

  return (
    <>
      <div className="overflow-hidden rounded-b-xl border border-t-0 border-border bg-surface transition-opacity in-data-pending:opacity-50 lg:col-span-2">
        <div className={`${logGrid} border-b border-border bg-surface-low py-3! pl-4.5! text-xs font-medium text-muted max-md:hidden`}>
          <span>Clip</span>
          <span>Lifter &amp; lift</span>
          <span>AI result</span>
        </div>
        <ul className="divide-y divide-border">
          {logs.map((log) => (
            <li
              key={log.id}
              className={`border-l-2 transition-colors ${log.id === selected?.id ? "border-l-accent bg-surface-high" : "border-l-transparent hover:bg-surface-high"}`}
            >
              <AiLogRow
                log={log}
                onSelect={() => {
                  if (log.id !== selected?.id) setSelection({ id: log.id, rejecting: false });
                }}
              />
            </li>
          ))}
        </ul>
        {total === 0 && (
          <p className="p-5 text-sm text-muted">
            {params.outcome === "all"
              ? "No AI checks yet. One runs after a lifter logs a lift."
              : "No checks with this result."}
          </p>
        )}
        {logs.length > 0 && (
          <Pagination
            page={params.page}
            pageSize={pageSize}
            total={total}
            href={(page) => `${aiLogsHref({ ...params, page })}#ai-calls`}
          />
        )}
      </div>
      <ReviewPanel
        lift={selected?.lift}
        rejecting={selection?.rejecting ?? false}
        onRejectingChange={(rejecting) => setSelection((current) => current && { ...current, rejecting })}
        onReviewed={handleReviewed}
        onReload={handleReload}
        onClose={() => setSelection(null)}
        linkUser
      />
    </>
  );
}
