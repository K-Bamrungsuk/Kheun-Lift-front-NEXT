"use client";

import { useId, useState } from "react";
import { rejectCategoryLabels } from "@/features/lifts/components/lift-reject-reason";
import { rejectCategorySchema, type RejectCategory } from "@/features/lifts/types";

export function RejectLiftForm({
  submitLabel,
  pending,
  onSubmit,
  onCancel,
}: {
  submitLabel: string;
  pending: boolean;
  onSubmit: (category: RejectCategory, reason?: string) => void;
  onCancel: () => void;
}) {
  const uid = useId();
  const [category, setCategory] = useState("");
  const [reason, setReason] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(rejectCategorySchema.parse(category), reason.trim() || undefined);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor={`${uid}category`} className="text-sm text-muted">
          Category
        </label>
        <select
          id={`${uid}category`}
          required
          autoFocus
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="mt-2 min-h-12 w-full min-w-0 rounded-lg border border-border bg-background px-4 text-base appearance-none"
        >
          <option value="" disabled>
            Select
          </option>
          {rejectCategorySchema.options.map((value) => (
            <option key={value} value={value}>
              {rejectCategoryLabels[value]}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${uid}reason`} className="text-sm text-muted">
          {category === "other" ? "Note" : "Note (optional)"}
        </label>
        <textarea
          id={`${uid}reason`}
          rows={3}
          maxLength={300}
          required={category === "other"}
          value={reason}
          onChange={(event) => setReason(event.target.value.trimStart())}
          className="mt-2 w-full min-w-0 rounded-lg border border-border bg-background px-4 py-3 text-base"
        />
      </div>
      <p className="text-sm text-muted">This can&apos;t be undone.</p>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={pending}
          onClick={onCancel}
          className="min-h-12 flex-1 rounded-xl border border-border px-4 text-muted transition-colors hover:bg-surface-high disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 flex-1 rounded-xl bg-danger px-4 font-semibold text-background disabled:opacity-60"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
