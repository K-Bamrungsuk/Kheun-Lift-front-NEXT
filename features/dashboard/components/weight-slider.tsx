import { BAR_WEIGHT, MAX_WEIGHT, STEP } from "../attempt";

export function WeightSlider({
  weight,
  me,
  onChange,
}: {
  weight: number;
  me: { weight: number; rank: number } | null | undefined;
  onChange: (weight: number) => void;
}) {
  function position(value: number) {
    const onTrack = Math.min(Math.max(value, BAR_WEIGHT), MAX_WEIGHT);
    const share = (onTrack - BAR_WEIGHT) / (MAX_WEIGHT - BAR_WEIGHT);
    return { left: `calc(${share} * (100% - 1rem) + 0.5rem)` };
  }

  return (
    <div>
      <div className="relative h-10">
        {me && (
          <span
            className="absolute bottom-0 flex -translate-x-1/2 flex-col items-center whitespace-nowrap text-xs font-semibold text-foreground"
            style={position(me.weight)}
          >
            <span>
              You · <span className="text-accent">#{me.rank}</span>
            </span>
            <span className="h-5 w-0.5 rounded-full bg-foreground" />
          </span>
        )}
      </div>
      <input
        type="range"
        aria-label="Weight in kg"
        min={BAR_WEIGHT}
        max={MAX_WEIGHT}
        step={STEP}
        value={weight}
        onChange={(event) => onChange(Number(event.target.value))}
        className="block h-8 w-full cursor-pointer accent-accent"
      />
      <div className="flex justify-between text-xs text-muted tabular-nums">
        <span>{BAR_WEIGHT} kg</span>
        <span>{MAX_WEIGHT} kg</span>
      </div>
    </div>
  );
}
