import { FilterPill } from "@/components/ui/filter-pill";
import { userLiftsHref } from "../../queue-href";
import { userLiftFilterSchema, type LiftCountKey, type UserLiftFilter } from "../../types";
import { countBadge } from "./count-badge";

export function UserLiftFilters({
  userId,
  status,
  counts,
}: {
  userId: number;
  status: UserLiftFilter;
  counts: Record<LiftCountKey, number>;
}) {
  const all = Object.values(counts).reduce((sum, count) => sum + count, 0);

  return (
    <div className="rounded-t-xl border border-border bg-surface p-4 lg:col-span-2">
      <div className="relative flex w-fit max-w-full overflow-x-auto rounded-xl border border-border bg-surface-low p-1.5 [scrollbar-width:none]">
        {userLiftFilterSchema.options.map((value) => (
          <FilterPill
            key={value}
            replace
            variant="segment"
            href={userLiftsHref(userId, { status: value })}
            active={status === value}
          >
            {value !== "all" && (
              <span className={countBadge[value].color}>{countBadge[value].glyph}</span>
            )}
            <span className="capitalize">{value}</span>
            <span className="font-display tabular-nums">{value === "all" ? all : counts[value]}</span>
          </FilterPill>
        ))}
      </div>
    </div>
  );
}
