import { passTarget } from "../pass-target";
import type { LeaderboardEntry } from "../types";
import { LiftValue } from "@/features/lifts/components/lift-value";

export function MyRank({
  entries,
  meId,
  isOwnBoard,
}: {
  entries: LeaderboardEntry[];
  meId: number;
  isOwnBoard: boolean;
}) {
  const index = entries.findIndex((entry) => entry.userId === meId);
  if (index === -1 && !isOwnBoard) return null;
  const mine = entries[index];
  const above = entries[index - 1];

  return (
    <div className="grid grid-cols-2 items-center gap-x-8 gap-y-4 rounded-xl border border-accent/35 bg-surface p-5 sm:grid-cols-[auto_1fr_auto]">
      <div>
        <p className="text-[10px] uppercase tracking-widest text-muted">Your rank</p>
        <p className="mt-1.5 text-3xl font-semibold leading-none tabular-nums text-accent">
          {mine ? mine.rank : <None />}
          {(mine || entries.length > 0) && (
            <>
              {" "}
              <span className="text-sm font-normal text-muted">of {entries.length}</span>
            </>
          )}
        </p>
      </div>
      <div className="text-right sm:order-last">
        <p className="text-[10px] uppercase tracking-widest text-muted">Your best</p>
        <p className="mt-2 text-lg font-semibold">
          {mine ? <LiftValue lift={mine} /> : <None />}
        </p>
      </div>
      <div className="col-span-2 border-t border-border pt-4 sm:col-span-1 sm:flex sm:flex-col sm:justify-center sm:self-stretch sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
        {!mine && <NotRankedHint />}
        {mine && above && <PassHint above={above} />}
        {mine && !above && (
          <p className="font-display text-2xl leading-tight tracking-wide text-accent">None stand above you</p>
        )}
      </div>
    </div>
  );
}

function None() {
  return (
    <>
      <span aria-hidden="true" className="text-muted">–</span>
      <span className="sr-only">none</span>
    </>
  );
}

function NotRankedHint() {
  return (
    <>
      <p className="font-display text-2xl leading-tight tracking-wide text-accent">Not ranked yet</p>
      <p className="mt-1 text-sm text-muted">
        Log a lift with a video. Once it&apos;s verified, you&apos;re on the board.
      </p>
    </>
  );
}

function PassHint({ above }: { above: LeaderboardEntry }) {
  const [moreReps, moreWeight] = passTarget(above);
  return (
    <>
      <p className="text-[10px] uppercase tracking-widest text-muted">
        To pass{" "}
        <span className="text-xs normal-case tracking-normal text-foreground">
          {above.user.username} · <LiftValue lift={above} />
        </span>
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-2 font-semibold">
        <span className="rounded-lg bg-surface-high px-3 py-1.5">
          <LiftValue lift={moreReps} />
        </span>
        <span className="text-[10px] font-normal uppercase tracking-widest text-muted">or</span>
        <span className="rounded-lg bg-surface-high px-3 py-1.5">
          <LiftValue lift={moreWeight} />
        </span>
      </div>
    </>
  );
}
