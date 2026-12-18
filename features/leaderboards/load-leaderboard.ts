import { notFound } from "next/navigation";
import { getExercises } from "@/features/lifts/api-server";
import type { User } from "@/features/users/types";
import { notFoundOnBadRequest } from "@/lib/api-server";
import { getLeaderboard, getWeightClasses } from "./api-server";

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export async function loadLeaderboard(
  params: Record<string, string | string[] | undefined>,
  me: User,
) {
  const query = {
    exercise: first(params.exercise),
    gender: first(params.gender),
    weightClass: first(params.weightClass),
  };
  const exercises = await getExercises();
  const exercise = query.exercise
    ? exercises.find((item) => String(item.id) === query.exercise)
    : exercises[0];
  if (!exercise) notFound();

  const gender = query.gender ?? me.gender ?? "male";
  const classesPromise = getWeightClasses(gender).catch(notFoundOnBadRequest);

  // Pill links carry the class, so only a first visit or a gender switch waits for the class list.
  let weightClass = query.weightClass;
  if (!weightClass && me.weightClass?.gender === gender) {
    weightClass = String(me.weightClass.id);
  }
  if (!weightClass) {
    const classes = await classesPromise;
    if (classes.length > 0) weightClass = String(classes[0].id);
  }

  const boardsPromise = Promise.all(
    exercises.map((item) =>
      getLeaderboard({
        exerciseId: item.id,
        weightClassId: weightClass,
        gender,
      }).catch(notFoundOnBadRequest),
    ),
  );

  const [classes, boards] = await Promise.all([classesPromise, boardsPromise]);
  return {
    exercises,
    exercise,
    gender,
    classes,
    weightClass,
    classLabel: classes.find((item) => String(item.id) === weightClass)?.name,
    isOwnBoard: me.gender === gender && String(me.weightClass?.id) === weightClass,
    boards: boards.map((board) => ({
      entries: board.data,
      standing: board.myStanding,
    })),
  };
}
