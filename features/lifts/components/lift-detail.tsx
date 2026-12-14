"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Avatar } from "@/components/ui/avatar";
import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import { Icon } from "@/components/ui/icon";
import { useCloseModal } from "@/hooks/use-close-modal";
import { youtubeEmbedUrl } from "@/lib/youtube";
import { deleteLift } from "../api";
import { EditLiftForm } from "../forms/edit-lift-form";
import { formatLiftDateTime } from "../format-lift-date";
import type { Lift } from "../types";
import { LiftMenu } from "./lift-menu";
import { LiftStatusBadge } from "./lift-status-badge";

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

  function handleSaved(newCaption: string | null) {
    setCaption(newCaption);
    setEditing(false);
    router.refresh();
  }

  async function handleDelete() {
    await deleteLift(lift.id);
    setConfirming(false);
    close();
    toast.success("Lift deleted", { className: "toast-danger" });
    router.refresh();
  }

  return (
    <section
      aria-labelledby="lift-title"
      className="space-y-5 rounded-xl bg-surface p-5 md:p-7"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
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
          {isOwner && (
            <LiftMenu
              disabled={editing}
              onEdit={() => setEditing(true)}
              onDelete={() => setConfirming(true)}
            />
          )}
        </div>
        {editing ? (
          <EditLiftForm
            liftId={lift.id}
            caption={caption}
            onSaved={handleSaved}
            onCancel={() => setEditing(false)}
          />
        ) : (
          caption && (
            <p className="whitespace-pre-line break-words text-base leading-6">
              {caption}
            </p>
          )
        )}
      </div>
      <div className="space-y-4 border-t border-border pt-5">
        <header className="flex items-start justify-between gap-3">
          <h2
            id="lift-title"
            className="text-xl font-semibold uppercase tracking-widest text-muted"
          >
            {lift.exercise.name} ·{" "}
            <span className="text-accent">{lift.weightClass.name} class</span>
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
        <LiftVideo lift={lift} />
      </div>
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
    </section>
  );
}

function LiftVideo({ lift }: { lift: Lift }) {
  if (!lift.videoUrl) return null;

  const embed = youtubeEmbedUrl(lift.videoUrl);
  if (embed) {
    return (
      <iframe
        src={embed}
        title={`${lift.exercise.name} video`}
        loading="lazy"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-lg bg-background"
      />
    );
  }

  return (
    <a
      href={lift.videoUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-lg bg-black px-4 text-center text-sm text-muted"
    >
      <span className="grid size-14 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
        <Icon name="play" className="ml-0.5 size-6" />
      </span>
      <span>
        This video can&apos;t play here.
        <span className="sr-only"> Open the video link in a new tab.</span>
      </span>
    </a>
  );
}
