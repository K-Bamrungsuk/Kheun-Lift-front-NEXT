const EXERCISE_ORDER = ["Squat", "Bench Press", "Deadlift"];

function place(exerciseName: string) {
  const index = EXERCISE_ORDER.indexOf(exerciseName);
  return index === -1 ? EXERCISE_ORDER.length : index;
}

export const byExerciseOrder = (a: string, b: string) => place(a) - place(b);
