import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { getExercises } from "@/features/lifts/api-server";
import type { User } from "@/features/user/types";
import { notFoundOnBadRequest } from "@/lib/api-server";
import { getLeaderboard, getWeightClasses } from "./api-server";

// Private cache lets the exercise links prefetch this page per user; the result stays in that user's browser.
export async function loadLeaderboard(
  query: { exercise?: string; gender?: string; weightClass?: string },
  me: User,
) {
  "use cache: private";
  cacheLife({ stale: 30 });

  const exercises = await getExercises();
  const exercise = query.exercise
    ? exercises.find((item) => String(item.id) === query.exercise)
    : exercises[0];
  if (!exercise) notFound();

  const gender = query.gender ?? me.gender ?? "male";
  // Go answers 400 or 404 for a bad gender, an unknown class, or a class of the other gender.
  // Check here, because an ApiError loses its class when it leaves the cache scope.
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

  const entriesPromise = getLeaderboard({
    exerciseId: exercise.id,
    weightClassId: weightClass,
    gender,
  }).catch(notFoundOnBadRequest);

  const [classes, entries] = await Promise.all([classesPromise, entriesPromise]);
  return { exercises, exercise, gender, classes, weightClass, entries };
}
