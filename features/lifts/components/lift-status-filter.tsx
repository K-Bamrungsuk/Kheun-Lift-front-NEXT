import { matchesStatusFilter } from "../matches-status-filter";
import type { Lift, StatusFilter } from "../types";
import { statusBadge } from "./lift-status-badge";

const filters: StatusFilter[] = ["all", "verified", "pending", "rejected"];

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
    <div className="ml-auto flex flex-wrap gap-1.5 md:gap-2">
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
      aria-pressed={active}
      aria-label={`${filter}, ${count} ${count === 1 ? "lift" : "lifts"}`}
      onClick={onClick}
      className={`flex min-h-11 shrink-0 items-center gap-1 rounded-lg border px-2.5 text-sm md:gap-1.5 md:px-3 tabular-nums transition-colors ${tone} ${dimmed}`}
    >
      {filter === "all" ? (
        <span>All</span>
      ) : (
        <span aria-hidden="true" className={statusBadge[filter].color}>
          {statusBadge[filter].glyph}
        </span>
      )}
      ({count})
    </button>
  );
}
