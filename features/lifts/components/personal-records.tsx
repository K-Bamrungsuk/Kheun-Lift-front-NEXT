import { ExerciseImage } from "@/features/leaderboards/components/exercise-image";
import { getExercises } from "../api-server";
import { getPersonalRecords } from "../get-personal-records";
import type { Lift } from "../types";

export async function PersonalRecords({ lifts }: { lifts: Lift[] }) {
  const exercises = await getExercises();

  return (
    <section aria-labelledby="records-title" className="space-y-3">
      <h2
        id="records-title"
        className="text-xs font-semibold uppercase tracking-widest text-muted"
      >
        Personal records
      </h2>
      <dl className="grid grid-cols-3 gap-2.5 text-center">
        {getPersonalRecords(lifts, exercises).map(({ id, name, best }) => (
          <RecordCard key={id} name={name} best={best} />
        ))}
      </dl>
    </section>
  );
}

function RecordCard({ name, best }: { name: string; best: Lift | undefined }) {
  return (
    <div className="min-w-0 rounded-xl bg-surface p-2.5 md:p-4">
      <dt className="font-display text-sm md:text-3xl">
        <ExerciseImage
          name={name}
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 230px, 33vw"
          className="mb-3 block aspect-[4/3] rounded-lg bg-background lg:aspect-[16/10]"
        />
        {name}
      </dt>
      <dd className="mt-1 text-2xl font-semibold tabular-nums tracking-tight md:text-3xl text-accent">
        {best ? (
          <>
            {best.weight}
            <span className="ml-1 text-sm font-normal text-muted">kg</span>
          </>
        ) : (
          "—"
        )}
      </dd>
      <dd className="mt-1 text-xs text-muted">
        {best ? `${best.reps} rep max` : "No verified lift"}
      </dd>
    </div>
  );
}
