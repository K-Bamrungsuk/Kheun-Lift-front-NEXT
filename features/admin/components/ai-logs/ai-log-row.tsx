import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { statusBadge } from "@/features/lifts/components/lift-status-badge";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { formatLiftDateTime } from "@/features/lifts/format-lift-date";
import { youtubeThumbnailUrl } from "@/lib/youtube";
import type { AiFlag, AiLog } from "../../types";
import { AiFlagBadge } from "../ai-flag-badge";
import { exerciseNames } from "../review/ai-check";

export const logGrid = "grid gap-x-4 p-4 md:grid-cols-[7rem_minmax(0,1fr)_11rem]";

const errorText: Record<string, string> = {
  unsupported_video: "The video can't be opened. It may be private, unlisted or deleted.",
  gemini_429: "The Gemini limit is reached.",
  gemini_timeout: "Gemini took too long to answer.",
  gemini_unreachable: "Gemini can't be reached.",
  gemini_bad_response: "Gemini sent an answer we can't read.",
  ai_verifier_timeout: "The AI service took too long to answer.",
  ai_verifier_unreachable: "The AI service can't be reached.",
  ai_verifier_bad_response: "The AI service sent an answer we can't read.",
};

export function AiLogRow({ log, onSelect }: { log: AiLog; onSelect: () => void }) {
  const { lift } = log;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`${logGrid} w-full grid-cols-[6rem_minmax(0,1fr)] items-start gap-y-1 text-left focus-visible:-outline-offset-2! ${lift.deletedAt ? "opacity-60" : ""}`}
    >
      <ClipThumbnail log={log} />
      <span className="truncate text-sm font-medium">{lift.user.username}</span>
      <LogResult log={log} />
      <span className="space-y-1 max-md:col-span-2 max-md:mt-2">
        <span className="flex items-baseline gap-x-3">
          <span className="w-14 shrink-0 text-xs text-muted">Logged</span>
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-xl leading-7">
              <LiftValue lift={lift} />
            </span>
            <span className="text-sm">{lift.exercise.name}</span>
          </span>
        </span>
        <span className="flex items-baseline gap-x-3">
          <span className="w-14 shrink-0 text-xs text-muted">AI saw</span>
          <AiSaw log={log} />
        </span>
      </span>
      <span className="flex flex-wrap gap-x-3 text-xs leading-5 tabular-nums text-muted max-md:col-span-2 max-md:mt-1 md:block">
        <time dateTime={log.createdAt} className="block">
          {formatLiftDateTime(log.createdAt)}
        </time>
        <span className="block">
          {(log.durationMs / 1000).toFixed(1)} s{log.attempt > 1 && ` · Attempt ${log.attempt}`}
        </span>
        {log.model && <span className="block truncate">{log.model}</span>}
        {lift.deletedAt && <span className="block">Lift deleted</span>}
      </span>
    </button>
  );
}

function ClipThumbnail({ log: { outcome, lift } }: { log: AiLog }) {
  const src = lift.videoUrl ? youtubeThumbnailUrl(lift.videoUrl) : null;

  return (
    <span className="relative row-span-2 grid aspect-video w-full place-items-center overflow-hidden rounded-lg border border-border bg-background text-muted">
      {src && outcome !== "unsupported_video" ? (
        <Image src={src} alt="" fill unoptimized sizes="7rem" className="object-cover" />
      ) : (
        <Icon name="eyeOff" className="size-5" />
      )}
    </span>
  );
}

function LogResult({ log: { outcome, lift } }: { log: AiLog }) {
  if (outcome === "auto_rejected") {
    return (
      <span className={`flex items-center gap-1.5 text-sm font-medium ${statusBadge.rejected.color}`}>
        <span className="grid size-4 place-items-center leading-none">{statusBadge.rejected.glyph}</span>
        Auto-rejected
      </span>
    );
  }
  if (outcome !== "checked") {
    return (
      <span className="flex items-center gap-1.5 text-sm font-medium text-warning">
        <Icon name="alert" className="size-4 shrink-0" />
        Failed
      </span>
    );
  }
  if (lift.videoCheck && lift.videoCheck.flags.length > 0) {
    return (
      <span className="flex h-5 items-center">
        <AiFlagBadge lift={lift} />
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 text-sm font-medium">
      <Icon name="eye" className="size-4 shrink-0" />
      No flags
    </span>
  );
}

function AiSaw({ log: { outcome, lift } }: { log: AiLog }) {
  if (outcome !== "checked" && outcome !== "auto_rejected") {
    return <span className="text-sm text-muted">{errorText[outcome] ?? `Error: ${outcome}`}</span>;
  }

  const observation = lift.videoCheck?.observation;
  if (!observation) return null;

  if (!observation.liftVisible) {
    return <span className="line-clamp-2 text-sm">{observation.summary}</span>;
  }

  const flags = lift.videoCheck?.flags ?? [];
  const color = (flag: AiFlag) => (flags.includes(flag) ? "text-warning" : "");

  return (
    <span className="flex flex-wrap items-baseline gap-x-2">
      <span className="whitespace-nowrap font-display text-xl leading-7 tabular-nums">
        <span className={color("weight_mismatch")}>{observation.weightKg ?? "?"}</span>
        <span className="ml-0.5 text-xs text-muted">kg</span>
        <span className={`ml-1 ${color("reps_mismatch") || "text-muted"}`}>× {observation.reps ?? "?"}</span>
      </span>
      <span className={`text-sm ${color("exercise_mismatch")}`}>{exerciseNames[observation.exercise]}</span>
    </span>
  );
}
