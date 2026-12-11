import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { bodyWeightMultiple } from "@/features/lifts/body-weight-multiple";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { boardHref } from "../board-href";
import type { Standing } from "../types";
import { ExerciseImage } from "./exercise-image";

export function StandingList({ standings }: { standings: Standing[] }) {
  return (
    <section aria-labelledby="standings-title" className="rounded-[20px] bg-surface p-5 lg:p-6">
      <div className="flex items-center justify-between gap-3">
        <h2 id="standings-title" className="font-semibold">
          Your standings
        </h2>
        <Link
          href="/leaderboard"
          className="flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent"
        >
          Leaderboard
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>
      <ul className="mt-2 divide-y divide-border">
        {standings.map((standing) => (
          <li key={standing.exerciseId}>
            <StandingRow standing={standing} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function StandingRow({ standing }: { standing: Standing }) {
  const { exercise, me, total } = standing;

  return (
    <Link
      href={boardHref(standing)}
      className="group grid min-h-18 grid-cols-[3.25rem_1fr_auto] items-center gap-3.5 py-3"
    >
      <span className="size-13 overflow-hidden rounded-xl bg-background">
        <ExerciseImage name={exercise.name} sizes="104px" className="h-full scale-125 object-[25%_60%]" />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-lg leading-tight group-hover:text-accent">
          {exercise.name}
        </span>
        <span className="block truncate text-[13px] text-muted">
          <RowNote standing={standing} />
        </span>
      </span>
      <span className="text-right text-[13px] leading-tight text-muted tabular-nums">
        <strong className="block text-xl font-semibold text-accent">
          {me ? `#${me.rank}` : "—"}
        </strong>
        {me ? `of ${total}` : `${total} ${total === 1 ? "lifter" : "lifters"}`}
      </span>
    </Link>
  );
}

function RowNote({ standing }: { standing: Standing }) {
  const { me, median, total } = standing;

  if (total === 0) return "No verified lifts yet";
  if (!me) {
    return (
      <>
        Not ranked{median && <> · median <LiftValue lift={median} /></>}
      </>
    );
  }

  const multiple = bodyWeightMultiple(me);
  return (
    <>
      Best <LiftValue lift={me} />
      {multiple && ` · ${multiple}`}
    </>
  );
}
