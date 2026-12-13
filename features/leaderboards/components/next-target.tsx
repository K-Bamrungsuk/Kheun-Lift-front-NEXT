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
  const [position, setPosition] = useState(() => closestIndex(standings));
  const standing = standingAt(standings, position);

  return (
    <section
      aria-labelledby="next-target-title"
      className="flex flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-surface lg:row-span-2"
    >
      <div className="relative min-h-56 flex-1">
        <div
          className="absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(${position * -100}%)` }}
        >
          {[position - 2, position - 1, position, position + 1, position + 2].map((slot) => (
            <div key={slot} className="absolute inset-y-0 w-full" style={{ left: `${slot * 100}%` }}>
              <ExerciseImage
                name={standingAt(standings, slot).exercise.name}
                sizes="(min-width: 1024px) 680px, 100vw"
                className="h-full"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-surface" />
        <ArrowButton
          label={`Show ${standingAt(standings, position - 1).exercise.name}`}
          className="left-4"
          iconClassName="rotate-90"
          onClick={() => setPosition(position - 1)}
        />
        <ArrowButton
          label={`Show ${standingAt(standings, position + 1).exercise.name}`}
          className="right-4"
          iconClassName="-rotate-90"
          onClick={() => setPosition(position + 1)}
        />
      </div>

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

function ArrowButton({
  label,
  className,
  iconClassName,
  onClick,
}: {
  label: string;
  className: string;
  iconClassName: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-2/5 grid size-11 place-items-center rounded-full border border-border bg-background/80 transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      <Icon name="chevronDown" className={`size-5 ${iconClassName}`} />
    </button>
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
        <Heading title={exercise.name} />
        {median && <Versus left={null} right={median} rightLabel="Median" gap="to median" />}
      </>
    );
  }

  if (above) {
    return (
      <>
        <h2 id="next-target-title" className="text-center font-display text-3xl leading-tight text-balance lg:text-5xl">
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
        title={exercise.name}
        note={below ? undefined : "You are the only ranked lifter in your class."}
      />
      {below && (
        <Versus
          left={below}
          leftLabel={`${below.user.username} · #${below.rank}`}
          right={me}
          rightLabel={<You entry={me} />}
          gap={leadText(me, below)}
        />
      )}
    </>
  );
}

function Heading({ title, note }: { title: string; note?: string }) {
  return (
    <div>
      <h2 id="next-target-title" className="text-center font-display text-3xl leading-tight text-balance lg:text-5xl">
        {title}
      </h2>
      {note && <p className="mt-2 text-center text-sm text-muted">{note}</p>}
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
  rightLabel: React.ReactNode;
  gap: string;
}) {
  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-2xl bg-surface-low px-3 py-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-3 sm:px-5">
      <div className="min-w-0">
        <p className="truncate text-[13px] text-muted">
          {leftLabel ?? <You entry={left} />}
        </p>
        <p className="text-lg font-semibold sm:text-xl lg:text-3xl">
          {left ? <LiftValue lift={left} /> : <span className="text-muted">Not ranked</span>}
        </p>
      </div>
      <div className="flex flex-col items-center gap-1 text-center text-accent">
        <Icon name="arrowRight" className="size-5" />
        <span className="text-xs text-muted">{gap}</span>
      </div>
      <div className="min-w-0 text-right">
        <p className="truncate text-[13px] text-muted">{rightLabel}</p>
        <p className="text-lg font-semibold sm:text-xl lg:text-3xl">
          <LiftValue lift={right} />
        </p>
      </div>
    </div>
  );
}

function You({ entry }: { entry: LeaderboardEntry | null }) {
  return (
    <>
      <b className="font-semibold text-accent">You</b>
      {entry && ` · #${entry.rank}`}
    </>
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

function standingAt(standings: Standing[], position: number) {
  const count = standings.length;
  return standings[((position % count) + count) % count];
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
