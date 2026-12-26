"use client";

import { useState } from "react";
import { boardHref } from "@/features/leaderboards/board-href";
import type { Standing } from "@/features/leaderboards/types";
import { closestTargetIndex } from "../closest-target";
import { ArrowLink } from "@/components/ui/arrow-link";
import { TargetBody } from "./target-body";
import { TargetCard } from "./target-card";

export function NextTarget({
  standings,
  logLiftButton,
}: {
  standings: Standing[];
  logLiftButton: React.ReactNode;
}) {
  const [index, setIndex] = useState(() => closestTargetIndex(standings));
  const standing = standings[index];

  return (
    <TargetCard
      exerciseNames={standings.map((s) => s.exercise.name)}
      index={index}
      onSelect={setIndex}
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
