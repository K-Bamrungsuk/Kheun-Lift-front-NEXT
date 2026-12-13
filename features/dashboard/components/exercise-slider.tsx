import { Icon } from "@/components/ui/icon";
import type { Standing } from "@/features/leaderboards/types";
import { ExerciseImage } from "@/features/leaderboards/components/exercise-image";
import { standingAt } from "../slide-position";

export function ExerciseSlider({
  standings,
  slide,
  onMove,
}: {
  standings: Standing[];
  slide: number;
  onMove: (slide: number) => void;
}) {
  const nameAt = (slot: number) => standingAt(standings, slot).exercise.name;

  return (
    <div className="relative min-h-56 flex-1">
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(${slide * -100}%)` }}
      >
        {/* Two slides each side, so a quick second click never slides in an empty space. */}
        {[slide - 2, slide - 1, slide, slide + 1, slide + 2].map((slot) => (
          <div key={slot} className="absolute inset-y-0 w-full" style={{ left: `${slot * 100}%` }}>
            <ExerciseImage
              name={nameAt(slot)}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="h-full"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-surface" />
      <ArrowButton
        label={`Show ${nameAt(slide - 1)}`}
        className="left-4"
        iconClassName="rotate-90"
        onClick={() => onMove(slide - 1)}
      />
      <ArrowButton
        label={`Show ${nameAt(slide + 1)}`}
        className="right-4"
        iconClassName="-rotate-90"
        onClick={() => onMove(slide + 1)}
      />
    </div>
  );
}

function ArrowButton({
  label,
  className,
  iconClassName,
  onClick,
}: {
  label: string;
  className: string;
  iconClassName: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`absolute top-2/5 grid size-11 place-items-center rounded-full border border-border bg-background/80 transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      <Icon name="chevronDown" className={`size-5 ${iconClassName}`} />
    </button>
  );
}
