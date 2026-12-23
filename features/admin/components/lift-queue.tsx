"use client";

import {
  addTransitionType,
  startTransition,
  useEffect,
  useState,
  useSyncExternalStore,
  ViewTransition,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Avatar } from "@/components/ui/avatar";
import { Dialog } from "@/components/ui/modal";
import { Spinner } from "@/components/ui/spinner";
import { LiftStatusBadge } from "@/features/lifts/components/lift-status-badge";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { formatLiftDateTime } from "@/features/lifts/format-lift-date";
import { applyReview } from "../apply-review";
import { queueHref } from "../queue-href";
import type { AdminLiftParams, LiftForAdmin, LiftPageForAdmin } from "../types";
import { LiftReview } from "./lift-review";
import { Pagination } from "./pagination";
import { QuickActions } from "./review-actions";
import { WeightClassBadge } from "./weight-class-badge";

const onReviewOnly = { "lift-reviewed": "auto", default: "none" };
const desktopQuery = "(min-width: 64rem)";
const cellGrid =
  "grid min-w-0 grow gap-x-4 p-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]";
const actionCell = "w-44 shrink-0 pr-4 max-md:hidden";

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function LiftQueue({
  liftPage,
  params,
}: {
  liftPage: LiftPageForAdmin;
  params: AdminLiftParams & { page: number };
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

  // Reapplied on every refresh: one that started before a later review still lists that lift.
  const { lifts, total, pageSize } = reviewed.reduce(
    (page, lift) => applyReview(page, lift, status),
    liftPage,
  );
  const selected = lifts.find((lift) => lift.id === selection?.id);

  function handleReviewed(lift: LiftForAdmin) {
    setSelection((current) => {
      if (current?.id !== lift.id) return current;
      return status === "all" ? { id: lift.id, rejecting: false } : null;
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
      key={selected.id}
      lift={selected}
      rejecting={selection.rejecting}
      onRejectingChange={(rejecting) => setSelection({ id: selected.id, rejecting })}
      onReviewed={handleReviewed}
      onReload={handleReload}
    />
  );

  return (
    <>
      <div className="overflow-hidden rounded-b-xl border border-t-0 border-border bg-surface lg:col-span-2">
        <div className="flex border-b border-border bg-surface-low text-[10px] font-medium uppercase tracking-widest text-muted max-md:hidden">
          <div className={`${cellGrid} py-3`}>
            <span>Athlete</span>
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
                  showStatus={status === "all"}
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
        {lifts.length === 0 && total > 0 && <Spinner />}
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
            href={(page) => queueHref({ ...params, page })}
          />
        )}
      </div>
      <aside className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl border border-border bg-surface max-lg:hidden col-start-3 row-span-2 row-start-1">
        {(isDesktop && panel) || (
          <p className="p-5 text-sm text-muted">Select a lift to review.</p>
        )}
      </aside>
      {!isDesktop && panel && (
        <Dialog wide onClose={() => setSelection(null)}>
          <div className="pt-12">{panel}</div>
        </Dialog>
      )}
    </>
  );
}

function QueueRow({
  lift,
  showStatus,
  onSelect,
}: {
  lift: LiftForAdmin;
  showStatus: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`${cellGrid} grid-cols-2 items-center gap-y-3 text-left focus-visible:-outline-offset-2!`}
    >
      <span className="flex min-w-0 items-center gap-3 max-md:col-span-2">
        <Avatar src={lift.user.profileImage} alt="" className="size-10 lg:max-xl:hidden" />
        <span className="min-w-0">
          <span className="block truncate text-sm font-medium">{lift.user.username}</span>
          <span className="block truncate text-xs text-muted">{lift.user.email}</span>
          <span className="mt-2 block">
            <WeightClassBadge name={lift.weightClass.name} />
          </span>
        </span>
      </span>
      <span className="min-w-0">
        <span className="block font-display text-2xl leading-7">
          <LiftValue lift={lift} />
        </span>
        <span className="block font-display text-lg leading-6 text-muted">{lift.exercise.name}</span>
      </span>
      <span className="space-y-1.5">
        <time dateTime={lift.createdAt} className="block text-xs tabular-nums text-muted">
          {formatLiftDateTime(lift.createdAt)}
        </time>
        {showStatus && <LiftStatusBadge status={lift.status} />}
      </span>
    </button>
  );
}
