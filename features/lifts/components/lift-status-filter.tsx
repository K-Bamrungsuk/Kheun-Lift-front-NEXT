import { matchesStatusFilter } from "../matches-status-filter";
import type { Lift, StatusFilter } from "../types";
import { statusBadge } from "./lift-status-badge";

const filters: StatusFilter[] = ["all", "verified", "pending", "rejected", "revoked"];

export function LiftStatusFilter({
  lifts,
  value,
  onChange,
}: {
  lifts: Lift[];
  value: StatusFilter;
  onChange: (filter: StatusFilter) => void;
}) {
  return (
    <div className="grid w-full grid-cols-5 gap-1 xl:flex xl:w-auto xl:gap-2">
      {filters.map((filter) => (
        <FilterChip
          key={filter}
          filter={filter}
          count={lifts.filter((lift) => matchesStatusFilter(lift, filter)).length}
          active={value === filter}
          onClick={() => onChange(filter)}
        />
      ))}
    </div>
  );
}

function FilterChip({
  filter,
  count,
  active,
  onClick,
}: {
  filter: StatusFilter;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  const tone = active
    ? "border-accent/25 bg-accent/10 text-accent"
    : "border-border bg-surface text-muted hover:bg-surface-high";
  const dimmed = count === 0 ? "opacity-70" : "";

  return (
    <button
      type="button"
      aria-label={`${filter}, ${count} ${count === 1 ? "lift" : "lifts"}`}
      onClick={onClick}
      className={`flex min-h-11 flex-col items-center justify-center rounded-lg border text-xs tabular-nums transition-colors xl:flex-row xl:gap-1.5 xl:px-3 xl:text-sm ${tone} ${dimmed}`}
    >
      <span className="capitalize xl:order-1">{filter}</span>
      <span className="flex gap-1 xl:contents">
        {filter !== "all" && (
          <span className={statusBadge[filter].color}>{statusBadge[filter].glyph}</span>
        )}
        <span className="xl:order-2">({count})</span>
      </span>
    </button>
  );
}
