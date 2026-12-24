"use client";

import {
  addTransitionType,
  startTransition,
  useEffect,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
  ViewTransition,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Dialog } from "@/components/ui/modal";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { applyReview } from "../../apply-review";
import { queueHref, userLiftsHref } from "../../queue-href";
import type { AdminLiftParams, LiftForAdmin, LiftPageForAdmin } from "../../types";
import { LiftReview } from "../review/lift-review";
import { Pagination } from "../pagination";
import { cellGrid, QueueRow } from "./queue-row";
import { QuickActions } from "../review/review-actions";

const onReviewOnly = { "lift-reviewed": "auto", default: "none" };
const desktopQuery = "(min-width: 64rem)";
const actionCell = "w-44 shrink-0 pr-4 max-md:hidden";

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function LiftQueue({
  liftPage,
  params,
  userId,
}: {
  liftPage: LiftPageForAdmin;
  params: AdminLiftParams & { page: number };
  userId?: number;
}) {
  const { status, search } = params;
  const router = useRouter();
  const [reviewed, setReviewed] = useState<LiftForAdmin[]>([]);
  const [reloads, setReloads] = useState(0);
  const [selection, setSelection] = useState<{ id: number; rejecting: boolean } | null>(null);
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => true,
  );

  // Refreshing in the same tick as setReviewed would hold the row until the refresh ends.
  useEffect(() => {
    if (reviewed.length > 0) router.refresh();
  }, [reviewed, router]);

  // Next keeps a left page mounted but hidden, so its video would keep playing.
  useLayoutEffect(() => () => setSelection(null), []);

  // Reapplied on every refresh: one that started before a later review still lists that lift.
  const { lifts, total, pageSize } = reviewed.reduce(
    (page, lift) => applyReview(page, lift, status),
    liftPage,
  );
  const selected = lifts.find((lift) => lift.id === selection?.id);

  function handleReviewed(lift: LiftForAdmin) {
    const next = status === "all" ? lift : lifts[lifts.findIndex(({ id }) => id === lift.id) + 1];
    setSelection((current) => {
      if (current?.id !== lift.id) return current;
      return next ? { id: next.id, rejecting: false } : null;
    });
    startTransition(() => {
      if (status !== "all") addTransitionType("lift-reviewed");
      setReviewed((current) => [...current, lift]);
    });
    toast.success(`Lift ${lift.status}`);
  }

  function handleReload() {
    setSelection(null);
    setReloads(reloads + 1);
    router.refresh();
  }

  const panel = selected && selection && (
    <LiftReview
      lift={selected}
      rejecting={selection.rejecting}
      onRejectingChange={(rejecting) => setSelection({ id: selected.id, rejecting })}
      onReviewed={handleReviewed}
      onReload={handleReload}
      linkUser={!userId}
    />
  );

  return (
    <>
      <div className="overflow-hidden rounded-b-xl border border-t-0 border-border bg-surface lg:col-span-2">
        <div className="flex border-b border-border bg-surface-low text-[10px] font-medium uppercase tracking-widest text-muted max-md:hidden">
          <div className={`${cellGrid} py-3`}>
            <span>{userId ? "Weight class" : "Lifter"}</span>
            <span>Lift &amp; load</span>
            <span>Submitted</span>
          </div>
          <span className={`${actionCell} py-3 text-right`}>Quick actions</span>
        </div>
        <ul className="divide-y divide-border">
          {lifts.map((lift) => (
            <ViewTransition key={lift.id} default="none" exit={onReviewOnly} update={onReviewOnly}>
              <li
                className={`flex items-center border-l-2 transition-colors ${lift.id === selected?.id ? "border-l-accent bg-surface-high" : "border-l-transparent hover:bg-surface-high"}`}
              >
                <QueueRow
                  lift={lift}
                  showUser={!userId}
                  showStatus={!!userId || status === "all"}
                  onSelect={() => {
                    if (lift.id !== selected?.id) setSelection({ id: lift.id, rejecting: false });
                  }}
                />
                <div className={actionCell}>
                  <QuickActions
                    key={`${lift.status}-${reloads}`}
                    lift={lift}
                    onReviewed={handleReviewed}
                    onReload={handleReload}
                    onReject={() => setSelection({ id: lift.id, rejecting: true })}
                  />
                </div>
              </li>
            </ViewTransition>
          ))}
        </ul>
        {lifts.length === 0 && total > 0 && <WorkingOverlay label="Loading" />}
        {total === 0 && (
          <p className="p-5 text-sm text-muted">
            {search
              ? "No lifts match your search."
              : `No ${status === "all" ? "" : `${status} `}lifts.`}
          </p>
        )}
        {lifts.length > 0 && (
          <Pagination
            page={params.page}
            pageSize={pageSize}
            total={total}
            href={(page) =>
              userId ? userLiftsHref(userId, { ...params, page }) : queueHref({ ...params, page })
            }
          />
        )}
      </div>
      <aside key={selected?.id} className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-xl border border-border bg-surface max-lg:hidden col-start-3 row-span-2 row-start-1">
        {(isDesktop && panel) || (
          <p className="p-5 text-sm text-muted">Select a lift to review.</p>
        )}
      </aside>
      {!isDesktop && panel && (
        <Dialog key={selected.id} wide onClose={() => setSelection(null)}>
          <div className="pt-12">{panel}</div>
        </Dialog>
      )}
    </>
  );
}
