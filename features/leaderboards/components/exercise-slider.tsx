import { Icon } from "@/components/ui/icon";
import { standingAt } from "../standing-position";
import type { Standing } from "../types";
import { ExerciseImage } from "./exercise-image";

export function ExerciseSlider({
  standings,
  position,
  onMove,
}: {
  standings: Standing[];
  position: number;
  onMove: (position: number) => void;
}) {
  return (
    <div className="relative min-h-56 flex-1">
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(${position * -100}%)` }}
      >
        {[position - 2, position - 1, position, position + 1, position + 2].map((slot) => (
          <div key={slot} className="absolute inset-y-0 w-full" style={{ left: `${slot * 100}%` }}>
            <ExerciseImage
              name={standingAt(standings, slot).exercise.name}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="h-full"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-surface" />
      <ArrowButton
        label={`Show ${standingAt(standings, position - 1).exercise.name}`}
        className="left-4"
        iconClassName="rotate-90"
        onClick={() => onMove(position - 1)}
      />
      <ArrowButton
        label={`Show ${standingAt(standings, position + 1).exercise.name}`}
        className="right-4"
        iconClassName="-rotate-90"
        onClick={() => onMove(position + 1)}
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
