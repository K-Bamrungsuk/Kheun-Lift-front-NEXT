"use client";

import { useId } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Field } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { SubmitButton } from "@/components/ui/submit-button";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { useCloseModal } from "@/hooks/use-close-modal";
import { useSubmit } from "@/hooks/use-submit";
import { createLift } from "../api";
import type { Exercise } from "../types";

const reviewRules = [
  "Full range of motion on every rep",
  "Every rep is locked out",
  "Nobody touches you or the bar",
  "Exercise, weight and reps match the video",
  "The video shows the whole lift clearly",
];

export function LogLiftForm({ exercises }: { exercises: Exercise[] }) {
  const router = useRouter();
  const close = useCloseModal();
  const uid = useId();
  const { error, pending, run } = useSubmit();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const caption = String(form.get("caption")).trim();

    run(async () => {
      await createLift({
        exerciseId: Number(form.get("exerciseId")),
        weight: Number(form.get("weight")),
        reps: Number(form.get("reps")),
        videoUrl: String(form.get("videoUrl")).trim(),
        // Go stores what it gets, so the form does not send an empty caption.
        caption: caption || undefined,
      });
      close();
      toast.success("Lift submitted for verification");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <fieldset>
        <legend className="mb-3 text-xs uppercase tracking-widest text-muted">
          Discipline
        </legend>
        <div className="grid grid-cols-3 gap-2">
          {exercises.map((exercise, index) => (
            <label key={exercise.id} className="cursor-pointer">
              <input
                type="radio"
                name="exerciseId"
                value={exercise.id}
                required
                defaultChecked={index === 0}
                className="peer sr-only"
              />
              <span className="flex min-h-12 items-center justify-center rounded-lg border border-border bg-background px-2 text-sm text-muted peer-checked:border-accent/50 peer-checked:bg-accent/10 peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent">
                {exercise.name}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 gap-4">
        <NumberField
          id={`${uid}weight`}
          name="weight"
          label="Load (kg)"
          min="0.5"
          max="1000"
          step="0.5"
          defaultValue="100"
        />
        <NumberField
          id={`${uid}reps`}
          name="reps"
          label="Reps"
          min="1"
          max="100"
          step="1"
          defaultValue="1"
        />
      </div>
      <div>
        <Field
          id={`${uid}video`}
          name="videoUrl"
          label="Verification video URL"
          type="url"
          placeholder="https://youtu.be/..."
        />
        <p className="mt-2 text-xs text-muted">Use a public or unlisted YouTube link.</p>
      </div>
      <div>
        <label htmlFor={`${uid}caption`} className="text-sm text-muted">
          Caption
        </label>
        <textarea
          id={`${uid}caption`}
          name="caption"
          rows={3}
          maxLength={2200}
          placeholder="How did it feel? Technique, equipment, or a new personal best."
          className="mt-3 w-full resize-y rounded-lg border border-border bg-background p-4 text-base leading-6 placeholder:text-muted/60"
        />
      </div>
      <div className="rounded-xl border border-border bg-surface-low p-4 text-sm">
        <h3 className="font-semibold">Before you submit</h3>
        <ul className="mt-2 space-y-1.5 text-muted">
          {reviewRules.map((rule) => (
            <li key={rule} className="flex gap-2">
              <span className="text-accent">✓</span>
              {rule}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-border pt-5">
        {error && <p className="mb-4 text-sm text-danger">{error}</p>}
        <SubmitButton pending={pending}>
          <Icon name="shieldCheck" />
          Submit lift
        </SubmitButton>
        {pending && <WorkingOverlay label="Submitting" />}
      </div>
    </form>
  );
}

function NumberField({
  label,
  id,
  ...props
}: { label: string; id: string } & React.ComponentProps<"input">) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs uppercase tracking-widest text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        type="number"
        required
        className="mt-3 min-h-16 w-full min-w-0 rounded-lg border border-border bg-background px-4 text-2xl tabular-nums"
        {...props}
      />
    </div>
  );
}
