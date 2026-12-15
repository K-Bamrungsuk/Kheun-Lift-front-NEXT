import { Icon } from "@/components/ui/icon";
import { genderSchema, type WeightClass } from "@/features/users/types";
import { FilterPill, Pill } from "./filter-pill";

export function LeaderboardFilters({
  exerciseId,
  gender,
  classes,
  weightClass,
  classLabel,
}: {
  exerciseId: number;
  gender: string;
  classes: WeightClass[];
  weightClass?: string;
  classLabel?: string;
}) {
  return (
    <div className="flex gap-2">
      <nav
        aria-label="Gender"
        className="grid h-11 w-24 grid-cols-2 gap-0.5 rounded-xl border border-border bg-surface-low p-0.5"
      >
        {genderSchema.options.map((value) => (
          <Pill
            key={value}
            variant="segment"
            query={{ exercise: exerciseId, gender: value }}
            active={gender === value}
          >
            <Icon name={value} />
            <span className="sr-only">{value}</span>
          </Pill>
        ))}
      </nav>
      {/* A new key remounts the pill after a pick, which closes its modal. */}
      {classLabel && (
        <FilterPill key={weightClass} id="class-title" title="Class" value={classLabel}>
          <nav aria-label="Weight class" className="grid grid-cols-4 gap-2">
            {classes.map((item) => (
              <Pill
                key={item.id}
                query={{ exercise: exerciseId, gender, weightClass: item.id }}
                active={String(item.id) === weightClass}
              >
                {item.name}
              </Pill>
            ))}
          </nav>
        </FilterPill>
      )}
    </div>
  );
}
