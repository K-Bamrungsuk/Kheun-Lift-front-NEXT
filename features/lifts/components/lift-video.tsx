import { Icon } from "@/components/ui/icon";
import { youtubeEmbedUrl } from "@/lib/youtube";
import type { Lift } from "../types";

export function LiftVideo({ lift }: { lift: Lift }) {
  if (!lift.videoUrl) return null;

  const embed = youtubeEmbedUrl(lift.videoUrl);
  if (embed) {
    return (
      <iframe
        src={embed}
        title={`${lift.exercise.name} video`}
        loading="lazy"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-lg bg-background"
      />
    );
  }

  return (
    <a
      href={lift.videoUrl}
      target="_blank"
      rel="noreferrer"
      className="group flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-lg bg-black px-4 text-center text-sm text-muted"
    >
      <span className="grid size-14 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
        <Icon name="play" className="ml-0.5 size-6" />
      </span>
      <span>
        This video can&apos;t play here.
        <span className="sr-only"> Open the video link in a new tab.</span>
      </span>
    </a>
  );
}
