"use client";

import { useSubmit } from "@/hooks/use-submit";
import { Icon } from "./icon";
import { Dialog } from "./modal";
import { WorkingOverlay } from "./working-overlay";

export function ConfirmDialog({
  title,
  confirmLabel = "Delete",
  pendingLabel = "Deleting",
  onConfirm,
  onCancel,
  children,
}: {
  title: string;
  confirmLabel?: string;
  pendingLabel?: string;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
  children: React.ReactNode;
}) {
  const { error, pending, run } = useSubmit();

  return (
    <Dialog locked={pending} onClose={onCancel}>
      <div className="px-5 pb-6 pt-14 text-center md:px-7">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-danger/10 text-danger">
          <Icon name="alert" className="size-7" />
        </span>
        <h2 className="mt-4 font-display text-2xl leading-7">
          {title}
        </h2>
        <p className="mt-2 text-sm text-muted">{children}</p>
        {error && <p className="mt-4 text-sm text-danger">{error}</p>}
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
            onClick={() => run(onConfirm)}
            disabled={pending}
            className="flex min-h-12 flex-1 items-center justify-center rounded-xl bg-danger px-4 font-semibold text-background disabled:opacity-60"
          >
            {confirmLabel}
          </button>
          {pending && <WorkingOverlay label={pendingLabel} />}
        </div>
      </div>
    </Dialog>
  );
}
