"use client";

import { useState } from "react";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { errorMessage } from "@/lib/api";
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
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [value, setValue] = useState(caption ?? "");
  const unchanged = value.trim() === (caption ?? "");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const updated = await updateLiftCaption(liftId, value.trim());
      onSaved(updated.caption);
    } catch (err) {
      setError(errorMessage(err));
      setSaving(false);
    }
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
          disabled={saving}
          onClick={onCancel}
          className="min-h-11 rounded-xl px-4 text-muted transition-colors hover:bg-surface-high disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving || unchanged}
          className="flex min-h-11 min-w-20 items-center justify-center rounded-xl bg-accent px-5 font-semibold text-background disabled:opacity-60"
        >
          Save
        </button>
        {saving && <WorkingOverlay label="Saving" />}
      </div>
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </form>
  );
}
