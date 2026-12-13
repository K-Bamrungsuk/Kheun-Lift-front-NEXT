import { Icon } from "@/components/ui/icon";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { leadText, passText } from "@/features/leaderboards/pass-target";
import type { LeaderboardEntry, Standing } from "@/features/leaderboards/types";

export function TargetBody({ standing }: { standing: Standing }) {
  const { exercise, me, above, below, median, total } = standing;

  if (total === 0) {
    return (
      <Heading note="Log one with a video and be the first on the board.">
        No verified {exercise.name} lifts in your class yet
      </Heading>
    );
  }

  if (!me) {
    return (
      <>
        <Heading>{exercise.name}</Heading>
        {median && (
          <Versus
            left={null}
            leftLabel={<You />}
            right={median}
            rightLabel="Median"
            gap="to median"
          />
        )}
      </>
    );
  }

  if (above) {
    return (
      <>
        <div>
          <p className="mb-1 text-center text-sm text-muted">{exercise.name}</p>
          <Heading>
            <span className="text-accent">{passText(me, above)}</span> to pass {above.user.username}
          </Heading>
        </div>
        <Versus
          left={me}
          leftLabel={<You rank={me.rank} />}
          right={above}
          rightLabel={`${above.user.username} · #${above.rank}`}
          gap="to pass"
        />
      </>
    );
  }

  return (
    <>
      <Heading note={below ? undefined : "You are the only ranked lifter in your class."}>
        {exercise.name}
      </Heading>
      {below && (
        <Versus
          left={below}
          leftLabel={`${below.user.username} · #${below.rank}`}
          right={me}
          rightLabel={<You rank={me.rank} />}
          gap={leadText(me, below)}
        />
      )}
    </>
  );
}

function Heading({ note, children }: { note?: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 id="next-target-title" className="text-center font-display text-3xl leading-tight text-balance lg:text-5xl">
        {children}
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
  leftLabel: React.ReactNode;
  right: LeaderboardEntry;
  rightLabel: React.ReactNode;
  gap: string;
}) {
  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 rounded-2xl bg-surface-low px-3 py-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-3 sm:px-5">
      <div className="min-w-0">
        <p className="truncate text-[13px] text-muted">{leftLabel}</p>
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

function You({ rank }: { rank?: number }) {
  return (
    <>
      <b className="font-semibold text-accent">You</b>
      {rank && ` · #${rank}`}
    </>
  );
}
