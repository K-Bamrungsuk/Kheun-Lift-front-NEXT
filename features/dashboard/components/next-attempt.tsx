"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/section-header";
import type { Standing } from "@/features/leaderboards/types";
import type { Exercise } from "@/features/lifts/types";
import { BAR_WEIGHT, MAX_WEIGHT, rankAt, startWeight, STEP } from "../attempt";
import { closestTargetIndex } from "../closest-target";
import { Barbell, PlateLegend } from "./barbell";
import { WeightSlider } from "./weight-slider";

type Board = {
  standing: Standing;
  lifters: { userId: number; username: string; weight: number }[];
};

export function NextAttempt({ exercises, boards }: { exercises: Exercise[]; boards: Board[] }) {
  const [index, setIndex] = useState(() => closestTargetIndex(boards.map((b) => b.standing)));
  const board = boards.at(index);
  const [weight, setWeight] = useState(() => startWeight(board?.standing));

  const me = board?.standing.me;
  const rivals = board?.lifters.filter((lifter) => lifter.userId !== me?.userId) ?? [];

  function selectExercise(next: number) {
    setIndex(next);
    setWeight(startWeight(boards.at(next)?.standing));
  }

  return (
    <section className="space-y-6 rounded-[20px] border border-accent/30 bg-surface p-5 md:p-8">
      <SectionHeader title="Next attempt">
        <div className="flex w-full rounded-xl border border-border bg-surface-low p-0.5 md:w-96">
          {exercises.map((exercise, i) => (
            <button
              key={exercise.id}
              type="button"
              onClick={() => selectExercise(i)}
              className={`min-h-11 flex-1 rounded-lg font-display text-base transition-colors ${i === index ? "bg-surface-high text-accent" : "text-muted hover:text-foreground"}`}
            >
              {exercise.name}
            </button>
          ))}
        </div>
      </SectionHeader>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8">
        <div className="space-y-6">
          <Barbell weight={weight} />
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <StepButton
              label="Less weight"
              disabled={weight <= BAR_WEIGHT}
              onClick={() => setWeight(weight - STEP)}
            >
              −
            </StepButton>
            <p className="min-w-40 text-center font-display text-5xl tabular-nums md:min-w-52 md:text-6xl">
              {weight}
              <span className="ml-1 text-lg text-muted">kg</span>
            </p>
            <StepButton
              label="More weight"
              disabled={weight >= MAX_WEIGHT}
              onClick={() => setWeight(weight + STEP)}
            >
              +
            </StepButton>
          </div>
          <WeightSlider weight={weight} me={me} onChange={setWeight} />
          <p className="text-balance text-center text-base md:text-lg">
            <AttemptResult standing={board?.standing} rivals={rivals} weight={weight} />
          </p>
        </div>
        <PlateLegend />
      </div>
    </section>
  );
}

function StepButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full border border-accent/40 text-2xl text-accent transition-colors hover:border-accent hover:bg-accent hover:text-background disabled:pointer-events-none disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function AttemptResult({
  standing,
  rivals,
  weight,
}: {
  standing: Standing | undefined;
  rivals: Board["lifters"];
  weight: number;
}) {
  if (!standing) return "Add your gender and body weight to see your rank.";

  const { me, total } = standing;
  if (total === 0) {
    return (
      <>
        No verified lifts in your class yet. You&apos;d be <Rank value={1} />.
      </>
    );
  }
  if (me && weight <= me.weight) {
    return (
      <>
        Your best is {me.weight} kg × {me.reps}. You&apos;d stay <Rank value={me.rank} />.
      </>
    );
  }

  const rank = rankAt(rivals, weight);
  if (rank > 100) return "You'd be outside the top 100.";

  const beaten = rivals.at(rank - 1);
  return (
    <>
      You&apos;d rank <Rank value={rank} /> of {me ? total : total + 1}
      {beaten && `, ahead of ${beaten.username}`}.
    </>
  );
}

function Rank({ value }: { value: number }) {
  return <b className="font-semibold text-accent">#{value}</b>;
}
