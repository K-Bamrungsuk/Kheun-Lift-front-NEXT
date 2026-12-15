"use client";

import { useState } from "react";
import { ExerciseSlider } from "@/features/dashboard/components/exercise-slider";
import { itemAtSlide } from "@/features/dashboard/slide-position";
import type { Exercise } from "@/features/lifts/types";

export function ExerciseSwitcher({
  exercises,
  initial,
  children,
}: {
  exercises: Exercise[];
  initial: number;
  children: React.ReactNode[];
}) {
  const [slide, setSlide] = useState(initial);

  function move(next: number) {
    setSlide(next);
    const url = new URL(window.location.href);
    url.searchParams.set("exercise", String(itemAtSlide(exercises, next).id));
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      <section
        aria-label="Exercise"
        className="mx-auto flex w-full max-w-2xl flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-surface"
      >
        <div className="flex aspect-[8/5] flex-col">
          <ExerciseSlider
            exerciseNames={exercises.map((item) => item.name)}
            slide={slide}
            onMove={move}
          />
        </div>
        <h2
          aria-live="polite"
          className="relative -mt-8 pb-5 text-center font-display text-3xl leading-tight lg:text-5xl"
        >
          {itemAtSlide(exercises, slide).name}
        </h2>
      </section>
      {itemAtSlide(children, slide)}
    </>
  );
}
