"use client";

import { useState } from "react";
import { boardHref } from "@/features/leaderboards/board-href";
import type { Standing } from "@/features/leaderboards/types";
import { closestTargetIndex, itemAtSlide } from "../slide-position";
import { ArrowLink } from "./arrow-link";
import { ExerciseSlider } from "./exercise-slider";
import { TargetBody } from "./target-body";

export function NextTarget({
  standings,
  logLiftButton,
}: {
  standings: Standing[];
  logLiftButton: React.ReactNode;
}) {
  const [slide, setSlide] = useState(() => closestTargetIndex(standings));
  const standing = itemAtSlide(standings, slide);

  return (
    <section
      aria-labelledby="next-target-title"
      className="flex flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-surface lg:row-span-2 lg:h-[40.5rem]"
    >
      <ExerciseSlider
        exerciseNames={standings.map((s) => s.exercise.name)}
        slide={slide}
        onMove={setSlide}
      />

      <div aria-live="polite" className="relative -mt-8 grid gap-5 px-6 pb-6 lg:px-8 lg:pb-8">
        <TargetBody standing={standing} />
        <div className="flex items-center justify-between gap-2">
          <ArrowLink href={boardHref(standing)}>
            {standing.exercise.name} leaderboard
          </ArrowLink>
          {logLiftButton}
        </div>
      </div>
    </section>
  );
}
