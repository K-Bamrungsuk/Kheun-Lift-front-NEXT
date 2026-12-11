import type { Exercise, Lift } from "./types";

export function getPersonalRecords(lifts: Lift[], exercises: Exercise[]) {
  return exercises.map(({ id, name }) => ({
    id,
    name,
    best: lifts
      .filter((lift) => lift.status === "verified" && lift.exerciseId === id)
      .sort((a, b) => b.weight - a.weight || b.reps - a.reps)
      .at(0),
  }));
}
