import { statusBadge } from "@/features/lifts/components/lift-status-badge";
import { statusFilterSchema, type Exercise } from "@/features/lifts/types";
import type { AdminLiftParams, FilterGroup } from "../../types";
import { tabStrip } from "../admin-page-header";
import { AdminToolbar } from "../admin-toolbar";
import { FilterChips } from "../filter-chips";
import { FilterOption } from "../filter-link";

const pendingSortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
];
const sortOptions = [...pendingSortOptions, { label: "Last reviewed", value: "reviewed" }];

export function LiftQueueFilters({
  status,
  exercises,
  groups,
}: {
  status: AdminLiftParams["status"];
  exercises: Exercise[];
  groups: FilterGroup[];
}) {
  // Pills use replace: Back would restore an old tab that still lists reviewed lifts.
  return (
    <div className="space-y-3 rounded-t-xl border border-border bg-surface p-4 lg:col-span-2">
      <div className="flex flex-wrap items-center gap-3">
        <div className={tabStrip}>
          {statusFilterSchema.options.map((value) => (
            <FilterOption key={value} variant="segment" name="status" value={value}>
              {value !== "all" && (
                <span className={statusBadge[value].color}>{statusBadge[value].glyph}</span>
              )}
              <span className="capitalize">{value}</span>
            </FilterOption>
          ))}
        </div>
        <AdminToolbar
          sortOptions={status === "pending" ? pendingSortOptions : sortOptions}
          groups={groups}
        />
      </div>
      <div className="relative -mx-4 flex gap-2 overflow-x-auto px-4 py-1.5 [scrollbar-width:none]">
        <FilterOption variant="chip" name="exerciseId">
          All lifts
        </FilterOption>
        {exercises.map((exercise) => (
          <FilterOption key={exercise.id} variant="chip" name="exerciseId" value={exercise.id}>
            {exercise.name}
          </FilterOption>
        ))}
      </div>
      <FilterChips groups={groups} />
    </div>
  );
}
