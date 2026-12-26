import { Icon } from "@/components/ui/icon";
import type { AiFlag, LiftForAdmin } from "../types";

export const aiFlagLabels = {
  unrelated_video: "Unrelated video",
  video_unclear: "Video unclear",
  exercise_mismatch: "Exercise differs",
  reps_mismatch: "Reps differ",
  weight_mismatch: "Weight differs",
  spotter_touch: "Spotter touch",
} satisfies Record<AiFlag, string>;

export function AiFlagBadge({ lift }: { lift: LiftForAdmin }) {
  const flags = lift.videoCheck?.flags ?? [];
  if (flags.length === 0) return null;

  return (
    <span className="flex items-center gap-1.5 text-xs text-warning">
      <Icon name="flag" className="size-3.5 shrink-0" />
      AI: {flags.length === 1 ? aiFlagLabels[flags[0]] : `${flags.length} flags`}
    </span>
  );
}
