import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { boardHref } from "@/features/leaderboards/board-href";
import type { Standing } from "@/features/leaderboards/types";
import { ArrowLink } from "@/components/ui/arrow-link";

export function StandingList({ standings }: { standings: Standing[] }) {
  return (
    <section>
      <SectionHeader title="Your standings">
        <ArrowLink href="/leaderboard">Leaderboard</ArrowLink>
      </SectionHeader>
      <ul className="mt-1 grid gap-2">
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
      className="grid grid-cols-[1fr_auto] items-center gap-3.5 rounded-xl bg-surface p-4 transition-colors hover:bg-surface-high"
    >
      <span className="min-w-0">
        <span className="block font-display text-lg">
          {exercise.name}
        </span>
        <span className="mt-0.5 block text-sm text-muted">
          <RowNote standing={standing} />
        </span>
      </span>
      <span className="text-right text-sm leading-tight text-muted tabular-nums">
        <strong className="block text-xl font-semibold text-accent">
          {me ? `#${me.rank}` : "—"}
        </strong>
        {me ? `of ${total}` : `${total} ${total === 1 ? "lifter" : "lifters"}`}
      </span>
    </Link>
  );
}

function RowNote({ standing }: { standing: Standing }) {
  const { me, median, percentAhead, total } = standing;

  if (total === 0) return "No verified lifts yet";
  if (!me) {
    return (
      <>
        Not ranked{median && <> · median <LiftValue lift={median} /></>}
      </>
    );
  }

  return (
    <>
      Best <LiftValue lift={me} />
      {percentAhead !== null && <> · ahead of {percentAhead}%</>}
    </>
  );
}
