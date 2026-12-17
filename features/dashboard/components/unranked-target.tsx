"use client";

import { useState } from "react";
import { itemAtSlide } from "../slide-position";
import { ExerciseSlider } from "./exercise-slider";

export function UnrankedTarget({ exerciseNames }: { exerciseNames: string[] }) {
  const [slide, setSlide] = useState(0);

  return (
    <section
      aria-labelledby="unranked-target-title"
      className="flex flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-surface lg:row-span-2 lg:h-[40.5rem]"
    >
      <ExerciseSlider exerciseNames={exerciseNames} slide={slide} onMove={setSlide} />

      <div className="relative -mt-8 grid gap-5 px-6 pb-6 lg:px-8 lg:pb-8">
        <h2
          id="unranked-target-title"
          aria-live="polite"
          className="text-center font-display text-3xl leading-tight text-balance lg:text-5xl"
        >
          {itemAtSlide(exerciseNames, slide)}
        </h2>
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-surface-low px-3 py-4 sm:px-5">
          <div>
            <p className="text-[13px] font-semibold text-accent">You</p>
            <p className="text-lg font-semibold text-muted sm:text-xl lg:text-3xl">Not ranked</p>
          </div>
          <p className="max-w-48 text-right text-xs text-muted">
            Add your gender and body weight to see your rank.
          </p>
        </div>
      </div>
    </section>
  );
}
