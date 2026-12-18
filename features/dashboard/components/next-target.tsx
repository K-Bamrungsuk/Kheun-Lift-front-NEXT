"use client";

import { useState } from "react";
import { boardHref } from "@/features/leaderboards/board-href";
import type { Standing } from "@/features/leaderboards/types";
import { closestTargetIndex, itemAtSlide } from "../slide-position";
import { ArrowLink } from "./arrow-link";
import { TargetBody } from "./target-body";
import { TargetCard } from "./target-card";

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
    <TargetCard
      labelledBy="next-target-title"
      exerciseNames={standings.map((s) => s.exercise.name)}
      slide={slide}
      onMove={setSlide}
    >
      <TargetBody standing={standing} />
      <div className="flex items-center justify-between gap-2">
        <ArrowLink href={boardHref(standing)}>
          {standing.exercise.name} leaderboard
        </ArrowLink>
        {logLiftButton}
      </div>
    </TargetCard>
  );
}
