export function LeaderboardHeader({
  total = 0,
  children,
}: {
  total?: number;
  children: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Leaderboard
        </h1>
        <p className="mt-1 text-sm tabular-nums text-muted">
          {total > 0
            ? `${total} ${total === 1 ? "lifter" : "lifters"}, ranked by best verified lift`
            : "Ranked by best verified lift"}
        </p>
      </div>
      {children}
    </header>
  );
}
