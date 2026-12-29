export const statCardGrid = "grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4";

export function StatCard({
  label,
  glyph,
  color,
  count,
  total,
  highlighted = false,
  children,
}: {
  label: string;
  glyph: React.ReactNode;
  color: string;
  count: number;
  total: number;
  highlighted?: boolean;
  children: React.ReactNode;
}) {
  const percent = total === 0 ? 0 : (count / total) * 100;

  return (
    <div className={`rounded-xl border bg-surface p-3 md:p-4 ${highlighted ? "border-accent/60" : "border-border"}`}>
      <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted md:tracking-widest">
        <span className={`grid size-8 shrink-0 place-items-center rounded-full bg-current/10 text-base ${color}`}>
          {glyph}
        </span>
        {label}
      </span>
      <span className="mt-3 block font-display text-4xl leading-9 tabular-nums">{count.toLocaleString("en")}</span>
      <span className="mt-1 flex h-5 items-baseline gap-1.5 text-sm text-muted">
        <span className="font-display text-lg leading-none tabular-nums">{percent.toFixed(2)}%</span>
        of total
      </span>
      <span className={`mt-3 block h-1.5 overflow-hidden rounded-full bg-background ${color}`}>
        <span className="block h-full rounded-full bg-current" style={{ width: `${percent}%` }} />
      </span>
      {children}
    </div>
  );
}
