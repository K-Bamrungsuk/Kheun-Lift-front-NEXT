import { Icon } from "@/components/ui/icon";
import type { Exercise } from "@/features/lifts/types";
import { genderSchema, type WeightClass } from "@/features/users/types";
import { ExerciseImage } from "./exercise-image";
import { FilterPill, Pill } from "./filter-pill";

export function ExerciseTabs({
  exercises,
  current,
  gender,
  weightClass,
}: {
  exercises: Exercise[];
  current: number;
  gender: string;
  weightClass?: string;
}) {
  return (
    <nav
      aria-label="Exercise"
      className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4"
    >
      {exercises.map((item) => (
        <Pill
          key={item.id}
          variant="picture"
          query={{ exercise: item.id, gender, weightClass }}
          active={item.id === current}
        >
          <ExerciseImage
            name={item.name}
            sizes="(min-width: 1152px) 360px, 33vw"
            className="aspect-[4/3] rounded-lg transition-opacity lg:aspect-[16/10]"
          />
          {item.name}
        </Pill>
      ))}
    </nav>
  );
}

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
    <div className="flex flex-wrap gap-2">
      <nav
        aria-label="Gender"
        className="grid w-26 grid-cols-2 gap-1 rounded-xl border border-border bg-surface-low p-1"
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
