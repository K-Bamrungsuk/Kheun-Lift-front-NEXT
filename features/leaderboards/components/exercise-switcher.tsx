"use client";

import { useState } from "react";
import type { Exercise } from "@/features/lifts/types";

export function ExerciseSwitcher({
  exercises,
  initial,
  headers,
  children,
}: {
  exercises: Exercise[];
  initial: number;
  headers: React.ReactNode[];
  children: React.ReactNode[];
}) {
  const [selected, setSelected] = useState(initial);

  function select(index: number) {
    setSelected(index);
    const url = new URL(window.location.href);
    url.searchParams.set("exercise", String(exercises[index].id));
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      {headers[selected]}
      <div className="flex border-b border-border">
        {exercises.map((exercise, index) => (
          <button
            key={exercise.id}
            type="button"
            onClick={() => select(index)}
            className={`-mb-px min-h-12 flex-auto border-b-2 font-display text-xl leading-none transition-colors md:min-h-14 md:flex-1 md:text-2xl ${index === selected ? "border-accent text-accent" : "border-transparent text-muted hover:text-foreground"}`}
          >
            {exercise.name}
          </button>
        ))}
      </div>
      {children[selected]}
    </>
  );
}
