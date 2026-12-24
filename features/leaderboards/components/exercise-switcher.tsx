"use client";

import { useSearchParams } from "next/navigation";
import { ExerciseImage } from "@/features/lifts/components/exercise-image";
import type { Exercise } from "@/features/lifts/types";

export function ExerciseSwitcher({
  exercises,
  sidebars,
  children,
}: {
  exercises: Exercise[];
  sidebars: React.ReactNode[];
  children: React.ReactNode[];
}) {
  const exerciseId = useSearchParams().get("exercise");
  const selected = Math.max(0, exercises.findIndex((item) => String(item.id) === exerciseId));

  function select(index: number) {
    const url = new URL(window.location.href);
    url.searchParams.set("exercise", String(exercises[index].id));
    window.history.replaceState(null, "", url);
  }

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:items-start">
      <div className="min-w-0 space-y-5">
        <div className="rounded-2xl bg-[#0f1929] px-2 pb-2 md:pb-3">
          <div className="mx-auto grid max-w-180 grid-cols-1 pb-2 md:pb-3">
            {exercises.map((exercise, index) => (
              <ExerciseImage
                key={exercise.id}
                name={exercise.name}
                sizes="(min-width: 1280px) 490px, (min-width: 768px) 720px, 100vw"
                className={`col-start-1 row-start-1 aspect-[8/5] mask-x-from-90% mask-b-from-90% transition-opacity duration-200 motion-reduce:transition-none ${index === selected ? "" : "opacity-0"}`}
              />
            ))}
          </div>
          <div className="mx-auto flex max-w-180 rounded-xl border border-border bg-surface-low p-0.5">
            {exercises.map((exercise, index) => (
              <button
                key={exercise.id}
                type="button"
                onClick={() => select(index)}
                className={`min-h-11 flex-1 rounded-lg font-display text-base transition-colors md:text-xl ${index === selected ? "bg-surface-high text-accent" : "text-muted hover:text-foreground"}`}
              >
                {exercise.name}
              </button>
            ))}
          </div>
        </div>
        {sidebars[selected]}
      </div>
      {children[selected]}
    </div>
  );
}
