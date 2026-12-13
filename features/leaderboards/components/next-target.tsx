"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { boardHref } from "../board-href";
import { closestIndex, standingAt } from "../standing-position";
import type { Standing } from "../types";
import { ExerciseSlider } from "./exercise-slider";
import { PassChips } from "./my-rank";
import { TargetBody } from "./target-body";

export function NextTarget({
  standings,
  logLift,
}: {
  standings: Standing[];
  logLift: React.ReactNode;
}) {
  const [position, setPosition] = useState(() => closestIndex(standings));
  const standing = standingAt(standings, position);

  return (
    <section
      aria-labelledby="next-target-title"
      className="flex flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-surface lg:row-span-2"
    >
      <ExerciseSlider standings={standings} position={position} onMove={setPosition} />

      <div aria-live="polite" className="relative -mt-8 grid gap-5 px-6 pb-6 lg:px-8 lg:pb-8">
        <TargetBody standing={standing} />
        {standing.me && standing.above && (
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
            Lift
            <div className="text-foreground">
              <PassChips target={standing.above} />
            </div>
          </div>
        )}
        <div className="flex items-center justify-between gap-2">
          <Link
            href={boardHref(standing)}
            className="flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent"
          >
            {standing.exercise.name} leaderboard
            <Icon name="arrowRight" className="size-4 shrink-0" />
          </Link>
          <ModalButton
            label="Log lift"
            labelledBy="attempt-title"
            className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-accent/40 pl-3 pr-4 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-accent hover:text-background"
            trigger={
              <>
                <Icon name="plus" className="size-4" />
                Log lift
              </>
            }
          >
            {logLift}
          </ModalButton>
        </div>
      </div>
    </section>
  );
}
