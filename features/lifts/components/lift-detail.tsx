"use client";

import { startTransition, useState, ViewTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import { Avatar } from "@/components/ui/avatar";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useCloseModal } from "@/hooks/use-close-modal";
import { deleteLift } from "../api";
import { EditLiftForm } from "../forms/edit-lift-form";
import type { Lift } from "../types";
import { LiftCaption } from "./lift-caption";
import { LiftFacts } from "./lift-facts";
import { LiftMenu } from "./lift-menu";
import { LiftRejectReason } from "./lift-reject-reason";
import { LiftStatusBadge } from "./lift-status-badge";
import { LiftVideo } from "./lift-video";

const heading = "text-xs font-semibold uppercase tracking-widest text-accent";

export function LiftDetail({
  lift,
  isOwner,
}: {
  lift: Lift;
  isOwner: boolean;
}) {
  const router = useRouter();
  const close = useCloseModal();
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [caption, setCaption] = useState(lift.caption);

  function changeEditing(next: boolean) {
    startTransition(() => setEditing(next));
  }

  function handleSaved(newCaption: string | null) {
    startTransition(() => {
      setCaption(newCaption);
      setEditing(false);
    });
    toast.success("Caption saved", { containerId: "lift-detail" });
    router.refresh();
  }

  async function handleDelete() {
    await deleteLift(lift.id);
    setConfirming(false);
    close();
    toast.success("Lift deleted");
    router.refresh();
  }

  return (
    <section className="mt-14 space-y-5 rounded-xl bg-surface p-5 md:p-7">
      <ViewTransition default="none" update="auto">
        <header className="space-y-5 border-b border-border pb-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className={heading}>Lift details</h2>
            <LiftStatusBadge status={lift.status} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <LiftAuthor lift={lift} isOwner={isOwner} />
            {isOwner && (
              <LiftMenu
                disabled={editing}
                onEdit={() => changeEditing(true)}
                onDelete={() => setConfirming(true)}
              />
            )}
          </div>
          <LiftFacts lift={lift} />
        </header>
      </ViewTransition>
      {lift.videoUrl && (
        <ViewTransition default="none" update="auto">
          <div className="overflow-hidden rounded-lg border border-border">
            <LiftVideo lift={lift} />
          </div>
        </ViewTransition>
      )}
      <ViewTransition default="none" update="auto">
        {(editing || caption) && (
          <div className="space-y-1 rounded-xl border border-border bg-surface-low p-4">
            <p className={heading}>Lifter notes</p>
            {editing ? (
              <EditLiftForm
                liftId={lift.id}
                caption={caption}
                onSaved={handleSaved}
                onCancel={() => changeEditing(false)}
              />
            ) : (
              caption && <LiftCaption caption={caption} />
            )}
          </div>
        )}
      </ViewTransition>
      <ViewTransition default="none" update="auto">
        <LiftRejectReason lift={lift} />
        <OffLeaderboardNote lift={lift} />
      </ViewTransition>
      {confirming && (
        <ConfirmDialog
          title="Delete this lift?"
          onConfirm={handleDelete}
          onCancel={() => setConfirming(false)}
        >
          {lift.status === "verified" &&
            !lift.retiredAt &&
            "This verified lift counts toward the leaderboard, so your rank may change. "}
          This cannot be undone.
        </ConfirmDialog>
      )}
      <ToastContainer
        containerId="lift-detail"
        position="top-right"
        theme="dark"
        hideProgressBar
      />
    </section>
  );
}

function OffLeaderboardNote({ lift }: { lift: Lift }) {
  if (!lift.retiredAt || lift.status === "rejected" || lift.status === "revoked") return null;

  return (
    <div className="space-y-1 rounded-xl border border-border bg-surface-low p-4 text-sm">
      <p className="font-semibold">This lift is off the leaderboard.</p>
      <p className="text-muted">
        The lifter changed weight class after this lift, so it can no longer rank. Moving back to
        the old class will not restore it.
      </p>
      <p className="text-muted">To rank again, the lifter has to log a new lift.</p>
    </div>
  );
}

function LiftAuthor({ lift, isOwner }: { lift: Lift; isOwner: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar src={lift.user.profileImage} alt="" className="size-12" />
      <Link
        href={isOwner ? "/profile" : `/users/${lift.userId}`}
        className="truncate text-lg font-semibold underline decoration-border underline-offset-4 hover:text-accent focus-visible:-outline-offset-2!"
      >
        {lift.user.username}
      </Link>
    </div>
  );
}
