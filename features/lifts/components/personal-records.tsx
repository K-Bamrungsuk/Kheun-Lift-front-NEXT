import { ExerciseImage } from "@/features/leaderboards/components/exercise-image";
import { getExercises } from "../api-server";
import { bodyWeightMultiple } from "../body-weight-multiple";
import { getPersonalRecords } from "../get-personal-records";
import type { Lift } from "../types";

export async function PersonalRecords({ lifts }: { lifts: Lift[] }) {
  const exercises = await getExercises();

  return (
    <section aria-labelledby="records-title" className="space-y-3">
      <div>
        <h2
          id="records-title"
          className="text-xs font-semibold uppercase tracking-widest text-muted"
        >
          Personal records
        </h2>
        <p className="mt-1 text-xs text-muted">
          Best verified lift. Bodyweight is yours on the day of the lift.
        </p>
      </div>
      <ul className="grid grid-cols-3 gap-2.5 text-center">
        {getPersonalRecords(lifts, exercises).map(({ id, name, best }) => (
          <RecordCard key={id} name={name} best={best} />
        ))}
      </ul>
    </section>
  );
}

function RecordCard({ name, best }: { name: string; best: Lift | undefined }) {
  const bodyWeightRatio = best && bodyWeightMultiple(best);

  return (
    <li className="min-w-0 rounded-xl bg-surface p-2.5 md:p-4">
      <h3 className="font-display text-sm md:text-3xl">
        <ExerciseImage
          name={name}
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 230px, 33vw"
          className="mb-3 block aspect-[4/3] rounded-lg bg-background lg:aspect-[16/10]"
        />
        {name}
      </h3>
      <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight md:text-3xl text-accent">
        {best ? (
          <>
            {best.weight}
            <span className="ml-1 text-sm font-normal text-muted">kg</span>
          </>
        ) : (
          "—"
        )}
      </p>
      <p className="mt-1 text-xs text-muted">
        {best ? `${best.reps} rep max` : "No verified lift"}
      </p>
      {bodyWeightRatio && (
        <p className="mt-3 border-t border-border pt-3">
          <span className="block text-lg font-semibold tabular-nums text-accent md:text-xl">
            {bodyWeightRatio}
            <span className="ml-0.5 text-sm font-normal text-muted">×</span>
          </span>
          <span className="text-xs text-muted">bodyweight</span>
        </p>
      )}
    </li>
  );
}
