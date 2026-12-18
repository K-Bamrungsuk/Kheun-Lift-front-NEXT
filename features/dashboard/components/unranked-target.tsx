"use client";

import { useState } from "react";
import { itemAtSlide } from "../slide-position";
import { TargetCard } from "./target-card";

export function UnrankedTarget({ exerciseNames }: { exerciseNames: string[] }) {
  const [slide, setSlide] = useState(0);

  return (
    <TargetCard
      labelledBy="unranked-target-title"
      exerciseNames={exerciseNames}
      slide={slide}
      onMove={setSlide}
    >
      <h2
        id="unranked-target-title"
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
    </TargetCard>
  );
}
