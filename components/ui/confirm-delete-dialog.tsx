"use client";

import { useState } from "react";
import { errorMessage } from "@/lib/api";
import { Icon } from "./icon";
import { Dialog } from "./modal";
import { WorkingOverlay } from "./working-overlay";

export function ConfirmDeleteDialog({
  title,
  onConfirm,
  onCancel,
  children,
}: {
  title: string;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
  children: React.ReactNode;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleConfirm() {
    setPending(true);
    setError("");
    try {
      await onConfirm();
    } catch (err) {
      setError(errorMessage(err));
      setPending(false);
    }
  }

  return (
    <Dialog labelledBy="confirm-delete-title" locked={pending} onClose={onCancel}>
      <div className="px-5 pb-6 pt-14 text-center md:px-7">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-danger/10 text-danger">
          <Icon name="alert" className="size-7" />
        </span>
        <h2 id="confirm-delete-title" className="mt-4 text-lg font-semibold">
          {title}
        </h2>
        <p className="mt-2 text-sm text-muted">{children}</p>
        {error && (
          <p role="alert" className="mt-4 text-sm text-danger">
            {error}
          </p>
        )}
        <div className="mt-6 flex gap-2">
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            disabled={pending}
            className="min-h-12 flex-1 rounded-xl border border-border px-4 text-sm text-muted transition-colors hover:bg-surface-high hover:text-foreground disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={pending}
            className="flex min-h-12 flex-1 items-center justify-center rounded-xl bg-danger px-4 font-semibold text-background disabled:opacity-60"
          >
            Delete
          </button>
          {pending && <WorkingOverlay label="Deleting" />}
        </div>
      </div>
    </Dialog>
  );
}
