"use client";

import { useState } from "react";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { useSubmit } from "@/hooks/use-submit";
import { updateLiftCaption } from "../api";

export function EditLiftForm({
  liftId,
  caption,
  onSaved,
  onCancel,
}: {
  liftId: number;
  caption: string | null;
  onSaved: (caption: string | null) => void;
  onCancel: () => void;
}) {
  const { error, pending, run } = useSubmit();
  const [value, setValue] = useState(caption ?? "");
  const unchanged = value.trim() === (caption ?? "");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(async () => {
      const updated = await updateLiftCaption(liftId, value.trim());
      onSaved(updated.caption);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-sm">
      <textarea
        aria-label="caption"
        name="caption"
        rows={3}
        maxLength={2200}
        autoFocus
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="w-full min-w-0 rounded-lg border border-border bg-background px-4 py-3 text-base"
      />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={onCancel}
          className="min-h-11 rounded-xl px-4 text-muted transition-colors hover:bg-surface-high disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={pending || unchanged}
          className="flex min-h-11 min-w-20 items-center justify-center rounded-xl bg-accent px-5 font-semibold text-background disabled:opacity-60"
        >
          Save
        </button>
        {pending && <WorkingOverlay label="Saving" />}
      </div>
      {error && (
        <p className="text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
