import { Icon } from "@/components/ui/icon";
import type { AiFlag, LiftForAdmin, VideoCheck } from "../../types";
import { aiFlagLabels } from "../ai-flag-badge";

export const exerciseNames = {
  squat: "Squat",
  bench_press: "Bench Press",
  deadlift: "Deadlift",
  other: "another exercise",
  unclear: "an unclear exercise",
};

export function AiCheck({ lift, check }: { lift: LiftForAdmin; check: VideoCheck }) {
  const { status, flags, observation, errorCode } = check;

  if (status === "queued") return <p>Not checked yet. You can decide without it.</p>;
  if (!observation) {
    return (
      <p>
        {errorCode === "unsupported_video"
          ? "AI couldn't open this video. It may be private, unlisted or deleted."
          : "The check failed. Judge by the video."}
      </p>
    );
  }

  const details = {
    unrelated_video: "The video doesn't seem to show a lift.",
    video_unclear: "AI couldn't see a full rep.",
    exercise_mismatch: `Logged ${lift.exercise.name}, AI saw ${exerciseNames[observation.exercise]}.`,
    reps_mismatch: `Logged ${lift.reps}, AI saw ${observation.reps}.`,
    weight_mismatch: `Logged ${lift.weight}kg, AI saw ${observation.weightKg}kg.`,
    spotter_touch: "A spotter may have touched the bar or the lifter.",
  } satisfies Record<AiFlag, string>;

  const unsure = [
    observation.exercise === "unclear" && "exercise",
    observation.reps === null && "reps",
    observation.weightKg === null && "weight",
    observation.spotterTouch === "unclear" && "spotter touch",
  ].filter(Boolean);

  return (
    <>
      {flags.length === 0 && <p className="font-semibold">No flags</p>}
      {flags.length > 0 && (
        <ul className="space-y-2">
          {flags.map((flag) => (
            <li key={flag} className="flex gap-2">
              <Icon name="flag" className="mt-0.5 size-4 shrink-0 text-warning" />
              <div className="min-w-0">
                <p className="font-semibold text-warning">{aiFlagLabels[flag]}</p>
                <p className="tabular-nums">{details[flag]}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="wrap-anywhere text-muted">“{observation.summary}”</p>
      {observation.liftVisible && unsure.length > 0 && (
        <p className="text-muted">AI couldn&apos;t tell: {unsure.join(", ")}.</p>
      )}
      <p className="text-xs text-muted">This is only a hint. Check the video.</p>
    </>
  );
}
