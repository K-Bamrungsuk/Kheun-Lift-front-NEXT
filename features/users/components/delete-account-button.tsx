"use client";

import { useState } from "react";
import { ConfirmDeleteDialog } from "@/components/ui/confirm-delete-dialog";
import { deleteMe } from "../api";

export function DeleteAccountButton() {
  const [confirming, setConfirming] = useState(false);

  async function handleDelete() {
    await deleteMe();
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full load drops the old user's state that Activity keeps
    window.location.href = "/login";
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="flex min-h-11 min-w-34 shrink-0 items-center justify-center rounded-xl border border-border px-4 text-sm font-medium text-danger transition-colors hover:border-danger hover:bg-danger hover:text-background"
      >
        Delete account
      </button>
      {confirming && (
        <ConfirmDeleteDialog
          title="Delete your account?"
          onConfirm={handleDelete}
          onCancel={() => setConfirming(false)}
        >
          Your profile and lifts will be removed. This cannot be undone.
        </ConfirmDeleteDialog>
      )}
    </>
  );
}
