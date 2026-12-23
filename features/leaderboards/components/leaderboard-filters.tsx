import { FilterPill } from "@/components/ui/filter-pill";
import { Icon } from "@/components/ui/icon";
import { genderSchema, type WeightClass } from "@/features/users/types";
import { leaderboardHref } from "../board-href";

const frame = "rounded-xl border border-border/60 bg-surface p-4";
const heading = "mb-2 text-xs uppercase tracking-widest text-muted";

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
    <div className="flex flex-col gap-3 lg:flex-row xl:flex-col">
      <div className={frame}>
        <p className={heading}>Gender</p>
        <div className="flex w-fit rounded-xl border border-border bg-surface-low p-0.5">
          {genderSchema.options.map((value) => (
            <FilterPill
              key={value}
              variant="segment"
              href={leaderboardHref({ exercise: exerciseId, gender: value })}
              active={gender === value}
            >
              <Icon name={value} className="size-4" />
              <span className="capitalize">{value}</span>
            </FilterPill>
          ))}
        </div>
      </div>
      <div className={`${frame} min-w-0 lg:grow`}>
        <p className={heading}>Weight class</p>
        <div className="relative -mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] xl:mx-0 xl:grid xl:grid-cols-4 xl:overflow-visible xl:px-0">
          {classes.map((item) => (
            <FilterPill
              key={item.id}
              variant="chip"
              href={leaderboardHref({ exercise: exerciseId, gender, weightClass: item.id })}
              active={String(item.id) === weightClass}
            >
              {item.name}
            </FilterPill>
          ))}
        </div>
      </div>
    </div>
  );
}
