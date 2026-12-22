import { Icon } from "@/components/ui/icon";
import { genderSchema, type WeightClass } from "@/features/users/types";
import { FilterPill } from "./filter-pill";

export function LeaderboardFilters({
  exerciseId,
  gender,
  classes,
  weightClass,
}: {
  exerciseId: number;
  gender: string;
  classes: WeightClass[];
  weightClass?: string;
}) {
  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
      <div className="flex shrink-0 self-start rounded-xl border border-border bg-surface-low p-0.5">
        {genderSchema.options.map((value) => (
          <FilterPill
            key={value}
            variant="segment"
            query={{ exercise: exerciseId, gender: value }}
            active={gender === value}
          >
            <Icon name={value} className="size-4" />
            <span className="capitalize">{value}</span>
          </FilterPill>
        ))}
      </div>
      <div className="relative -mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0">
        {classes.map((item) => (
          <FilterPill
            key={item.id}
            variant="chip"
            query={{ exercise: exerciseId, gender, weightClass: item.id }}
            active={String(item.id) === weightClass}
          >
            {item.name}
          </FilterPill>
        ))}
      </div>
    </div>
  );
}
