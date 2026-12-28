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
    <form onSubmit={handleSubmit} className="text-sm">
      <textarea
        aria-label="caption"
        name="caption"
        rows={3}
        maxLength={2200}
        autoFocus
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="block field-sizing-content min-h-18 max-h-60 w-full min-w-0 resize-none rounded-sm outline-2 outline-offset-4 outline-accent wrap-anywhere text-base md:text-sm"
      />
      <div className="absolute right-1 top-0.5 flex">
        <button
          type="button"
          disabled={pending}
          onClick={onCancel}
          className="min-h-11 rounded-lg px-3 text-muted transition-colors hover:text-foreground focus-visible:-outline-offset-2! disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={pending || unchanged}
          className="min-h-11 rounded-lg px-3 font-semibold text-accent focus-visible:-outline-offset-2! disabled:opacity-60"
        >
          Save
        </button>
        {pending && <WorkingOverlay label="Saving" />}
      </div>
      {error && <p className="mt-3 text-danger">{error}</p>}
    </form>
  );
}
