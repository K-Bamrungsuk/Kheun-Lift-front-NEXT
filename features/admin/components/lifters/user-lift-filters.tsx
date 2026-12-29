import { userLiftFilterSchema, type LiftCountKey } from "../../types";
import { tabStrip } from "../admin-page-header";
import { FilterOption } from "../filter-link";
import { countBadge } from "./count-badge";

export function UserLiftFilters({ counts }: { counts: Record<LiftCountKey, number> }) {
  const all = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="rounded-t-xl border border-border bg-surface p-4 lg:col-span-2">
      <div className={tabStrip}>
        {userLiftFilterSchema.options.map((value) => (
          <FilterOption key={value} variant="segment" name="status" value={value}>
            {value !== "all" && (
              <span className={countBadge[value].color}>{countBadge[value].glyph}</span>
            )}
            <span className="capitalize">{value}</span>
            <span className="font-display tabular-nums">{value === "all" ? all : counts[value]}</span>
          </FilterOption>
        ))}
      </div>
    </div>
  );
}
