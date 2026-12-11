"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { boardHref } from "../board-href";
import type { LeaderboardEntry, Standing } from "../types";
import { ExerciseImage } from "./exercise-image";
import { PassChips } from "./my-rank";

export function NextTarget({
  standings,
  logLift,
}: {
  standings: Standing[];
  logLift: React.ReactNode;
}) {
  const [index, setIndex] = useState(() => closestIndex(standings));
  const standing = standings[index];

  return (
    <section
      aria-labelledby="next-target-title"
      className="flex flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-surface lg:row-span-2"
    >
      <div className="relative min-h-56 flex-1">
        <ExerciseImage
          name={standing.exercise.name}
          sizes="(min-width: 1024px) 680px, 100vw"
          className="absolute inset-0 h-full"
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-surface" />
        <div
          role="group"
          aria-label="Lift"
          className="absolute top-4 left-4 flex gap-1 rounded-full bg-background/75 p-1 backdrop-blur"
        >
          {standings.map((item, i) => (
            <button
              key={item.exerciseId}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="min-h-9 rounded-full px-3.5 text-[13px] text-muted transition-colors hover:text-foreground aria-pressed:bg-accent aria-pressed:font-semibold aria-pressed:text-background"
            >
              {item.exercise.name}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="relative -mt-8 grid gap-5 px-6 pb-6 lg:px-8 lg:pb-8">
        <TargetBody standing={standing} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          {standing.me && standing.above && <PassChips target={standing.above} />}
          <div className="ml-auto flex gap-2">
            <Link
              href={boardHref(standing)}
              className="flex min-h-11 items-center gap-2 rounded-xl bg-surface-high px-4 text-sm font-semibold transition-colors hover:text-accent"
            >
              Board
              <Icon name="arrowUpRight" className="size-4" />
            </Link>
            <ModalButton
              label="Log lift"
              labelledBy="attempt-title"
              className="flex min-h-11 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-background transition-colors hover:bg-accent/90"
              trigger={
                <>
                  <Icon name="plus" className="size-5" />
                  Log lift
                </>
              }
            >
              {logLift}
            </ModalButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function TargetBody({ standing }: { standing: Standing }) {
  const { exercise, me, above, below, median, total } = standing;

  if (total === 0) {
    return (
      <Heading
        title={`No verified ${exercise.name} lifts in your class yet`}
        note="Log one with a video and be the first on the board."
      />
    );
  }

  if (!me) {
    return (
      <>
        <Heading
          title={`Not ranked in ${exercise.name}`}
          note={`Log a verified lift to join ${total} ${total === 1 ? "lifter" : "lifters"}.`}
        />
        {median && <Versus left={null} right={median} rightLabel="Median" gap="to median" />}
      </>
    );
  }

  if (above) {
    return (
      <>
        <h2 id="next-target-title" className="font-display text-3xl leading-tight text-balance lg:text-5xl">
          <span className="text-accent">{toPass(me, above)}</span> to pass {above.user.username}
        </h2>
        <Versus
          left={me}
          right={above}
          rightLabel={`${above.user.username} · #${above.rank}`}
          gap="to pass"
        />
      </>
    );
  }

  return (
    <>
      <Heading
        title={`You lead ${exercise.name}`}
        note={below ? undefined : "You are the only ranked lifter in your class."}
      />
      {below && (
        <Versus
          left={below}
          leftLabel={`${below.user.username} · #${below.rank}`}
          right={me}
          rightLabel={`You · #${me.rank}`}
          gap={leadText(me, below)}
        />
      )}
    </>
  );
}

function Heading({ title, note }: { title: string; note?: string }) {
  return (
    <div>
      <h2 id="next-target-title" className="font-display text-3xl leading-tight text-balance lg:text-5xl">
        {title}
      </h2>
      {note && <p className="mt-2 text-sm text-muted">{note}</p>}
    </div>
  );
}

function Versus({
  left,
  leftLabel,
  right,
  rightLabel,
  gap,
}: {
  left: LeaderboardEntry | null;
  leftLabel?: string;
  right: LeaderboardEntry;
  rightLabel: string;
  gap: string;
}) {
  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl bg-surface-low px-4 py-4 sm:px-5">
      <div className="min-w-0">
        <p className="truncate text-[13px] text-muted">
          {leftLabel ?? (
            <>
              <b className="font-semibold text-accent">You</b>
              {left && ` · #${left.rank}`}
            </>
          )}
        </p>
        <p className="text-xl font-semibold lg:text-3xl">
          {left ? <LiftValue lift={left} /> : <span className="text-muted">Not ranked</span>}
        </p>
      </div>
      <div className="flex flex-col items-center gap-1 text-center text-accent">
        <Icon name="arrowRight" className="size-5" />
        <span className="text-[11px] uppercase tracking-wider text-muted">{gap}</span>
      </div>
      <div className="min-w-0 text-right">
        <p className="truncate text-[13px] text-muted">{rightLabel}</p>
        <p className="text-xl font-semibold lg:text-3xl">
          <LiftValue lift={right} />
        </p>
      </div>
    </div>
  );
}

function toPass(me: LeaderboardEntry, above: LeaderboardEntry) {
  if (above.weight > me.weight) return `${Number((above.weight - me.weight).toFixed(1))} kg`;
  const reps = above.reps - me.reps + 1;
  return `${reps} more ${reps === 1 ? "rep" : "reps"}`;
}

function leadText(me: LeaderboardEntry, below: LeaderboardEntry) {
  if (me.weight > below.weight) return `${Number((me.weight - below.weight).toFixed(1))} kg lead`;
  const reps = me.reps - below.reps;
  if (reps === 0) return "Tied, you logged first";
  return `${reps} ${reps === 1 ? "rep" : "reps"} lead`;
}

function closestIndex(standings: Standing[]) {
  let best = 0;
  let bestGap = Infinity;
  standings.forEach(({ me, above }, i) => {
    if (!me || !above) return;
    const gap = above.weight - me.weight;
    if (gap < bestGap) {
      best = i;
      bestGap = gap;
    }
  });
  return best;
}
