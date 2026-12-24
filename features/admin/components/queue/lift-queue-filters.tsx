import { FilterPill } from "@/components/ui/filter-pill";
import { statusBadge } from "@/features/lifts/components/lift-status-badge";
import { statusFilterSchema, type Exercise } from "@/features/lifts/types";
import { queueHref } from "../../queue-href";
import type { AdminLiftParams } from "../../types";
import { AdminSearch } from "../admin-search";

export function LiftQueueFilters({
  params: { status, exerciseId, search },
  exercises,
}: {
  params: AdminLiftParams;
  exercises: Exercise[];
}) {
  // Pills use replace: Back would restore an old tab that still lists reviewed lifts.
  return (
    <div className="space-y-3 rounded-t-xl border border-border bg-surface p-4 lg:col-span-2">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex w-fit max-w-full overflow-x-auto rounded-xl border border-border bg-surface-low p-1.5 [scrollbar-width:none]">
          {statusFilterSchema.options.map((value) => (
            <FilterPill
              key={value}
              replace
              variant="segment"
              href={queueHref({ status: value, exerciseId, search })}
              active={status === value}
            >
              {value !== "all" && (
                <span className={statusBadge[value].color}>{statusBadge[value].glyph}</span>
              )}
              <span className="capitalize">{value}</span>
            </FilterPill>
          ))}
        </div>
        <AdminSearch
          action="/admin"
          search={search}
          clearHref={queueHref({ status, exerciseId })}
        >
          <input type="hidden" name="status" value={status} />
          {exerciseId && <input type="hidden" name="exerciseId" value={exerciseId} />}
        </AdminSearch>
      </div>
      <div className="relative -mx-4 flex gap-2 overflow-x-auto px-4 py-1.5 [scrollbar-width:none]">
        <FilterPill replace variant="chip" href={queueHref({ status, search })} active={!exerciseId}>
          All lifts
        </FilterPill>
        {exercises.map((exercise) => (
          <FilterPill
            key={exercise.id}
            replace
            variant="chip"
            href={queueHref({ status, exerciseId: exercise.id, search })}
            active={exerciseId === exercise.id}
          >
            {exercise.name}
          </FilterPill>
        ))}
      </div>
    </div>
  );
}
