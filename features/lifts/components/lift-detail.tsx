"use client";

import { startTransition, useState, ViewTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import { Avatar } from "@/components/ui/avatar";
import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import { useCloseModal } from "@/hooks/use-close-modal";
import { deleteLift } from "../api";
import { EditLiftForm } from "../forms/edit-lift-form";
import { formatLiftDateTime } from "../format-lift-date";
import type { Lift } from "../types";
import { LiftCaption } from "./lift-caption";
import { LiftMenu } from "./lift-menu";
import { LiftRejectReason } from "./lift-reject-reason";
import { LiftStatusBadge } from "./lift-status-badge";
import { LiftVideo } from "./lift-video";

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
    <section className="mt-14 space-y-6 rounded-xl bg-surface p-5 md:p-7">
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
      <ViewTransition default="none" update="auto">
        <div className="space-y-5">
          {lift.videoUrl && (
            <div className="-mx-5 md:-mx-7">
              <LiftVideo lift={lift} />
            </div>
          )}
          <LiftSummary lift={lift} />
        </div>
      </ViewTransition>
      <ViewTransition default="none" update="auto">
        {(editing || caption) && (
          <div className="border-t border-border pt-6">
            {editing ? (
              <EditLiftForm
                liftId={lift.id}
                caption={caption}
                onSaved={handleSaved}
                onCancel={() => changeEditing(false)}
              />
            ) : (
              caption && (
                <LiftCaption username={lift.user.username} caption={caption} />
              )
            )}
          </div>
        )}
      </ViewTransition>
      {confirming && (
        <ConfirmDeleteDialog
          title="Delete this lift?"
          onConfirm={handleDelete}
          onCancel={() => setConfirming(false)}
        >
          {lift.status === "verified" &&
            "This verified lift counts toward the leaderboard, so your rank may change. "}
          This cannot be undone.
        </ConfirmDeleteDialog>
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

function LiftAuthor({ lift, isOwner }: { lift: Lift; isOwner: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar src={lift.user.profileImage} alt="" className="size-12" />
      <div className="min-w-0">
        <Link
          href={isOwner ? "/profile" : `/users/${lift.userId}`}
          className="block truncate text-base font-semibold underline-offset-4 hover:underline"
        >
          {lift.user.username}
        </Link>
        <time
          dateTime={lift.createdAt}
          className="block text-sm tabular-nums text-muted"
        >
          {formatLiftDateTime(lift.createdAt)}
        </time>
      </div>
    </div>
  );
}

function LiftSummary({ lift }: { lift: Lift }) {
  return (
    <div className="space-y-4">
      <header className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-semibold uppercase tracking-widest text-muted">
          {lift.exercise.name} ·{" "}
          <span className="text-accent">
            {lift.weightClass.name} class
          </span>
        </h2>
        <LiftStatusBadge status={lift.status} />
      </header>
      <p className="flex items-baseline gap-1.5 tabular-nums">
        <span className="text-4xl font-semibold text-accent">
          {lift.weight}
        </span>
        <span className="text-sm text-muted">kg</span>
        <span className="ml-2 text-2xl text-muted">×</span>
        <span className="text-3xl">{lift.reps}</span>
        <span className="text-sm text-muted">rep</span>
      </p>
      <LiftRejectReason lift={lift} />
    </div>
  );
}
