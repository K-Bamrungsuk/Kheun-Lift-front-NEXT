"use client";

import { useState } from "react";
import type { Exercise } from "@/features/lifts/types";
import { ExerciseImage } from "./exercise-image";

export function ExerciseSwitcher({
  exercises,
  initial,
  children,
}: {
  exercises: Exercise[];
  initial: number;
  children: React.ReactNode[];
}) {
  const [selected, setSelected] = useState(initial);
  const [lastInitial, setLastInitial] = useState(initial);

  if (initial !== lastInitial) {
    setLastInitial(initial);
    setSelected(initial);
  }

  function select(index: number) {
    setSelected(index);
    const url = new URL(window.location.href);
    url.searchParams.set("exercise", String(exercises[index].id));
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      <div className="rounded-2xl bg-[#0f1929] px-2 pb-2 md:pb-3">
        <div className="mx-auto grid max-w-180 grid-cols-1 pb-2 md:pb-3">
          {exercises.map((exercise, index) => (
            <ExerciseImage
              key={exercise.id}
              name={exercise.name}
              sizes="(min-width: 768px) 720px, 100vw"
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
      {children[selected]}
    </>
  );
}
