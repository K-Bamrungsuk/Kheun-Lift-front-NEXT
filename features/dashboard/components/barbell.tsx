import { BAR_WEIGHT, PLATES, platesPerSide } from "../attempt";

const plateStyles: Record<number, { size: string; color: string }> = {
  25: { size: "h-full w-4", color: "bg-[#c9473d]" },
  20: { size: "h-full w-3.5", color: "bg-[#3f74c8]" },
  15: { size: "h-[88%] w-3.5", color: "bg-[#d9b23c]" },
  10: { size: "h-[72%] w-3", color: "bg-[#3f9d63]" },
  5: { size: "h-[50%] w-2.5", color: "bg-foreground" },
  2.5: { size: "h-[42%] w-2", color: "bg-[#5a677d]" },
  1.25: { size: "h-[34%] w-1.5", color: "bg-bronze" },
};

export function Barbell({ weight }: { weight: number }) {
  const plates = platesPerSide(weight);

  return (
    <div className="mx-auto flex h-28 w-full max-w-2xl items-center md:h-40">
      <Sleeve plates={plates} className="-scale-x-100" />
      <span className="h-1.5 flex-2 bg-muted" />
      <Sleeve plates={plates} />
    </div>
  );
}

export function PlateLegend() {
  return (
    <div className="border-t border-border pt-5 md:w-48 md:border-l md:border-t-0 md:pl-8 md:pt-0">
      <h3 className="text-sm font-semibold">Plate colors</h3>
      <ul className="mt-3 grid grid-cols-4 gap-y-2.5 text-sm text-muted tabular-nums md:grid-cols-1">
        {PLATES.map((plate) => (
          <li key={plate} className="flex items-center gap-2">
            <span className={`size-3.5 rounded-sm ${plateStyles[plate].color}`} />
            {plate} kg
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted">
        The bar is {BAR_WEIGHT} kg. Each plate goes on both sides, heaviest first.
      </p>
    </div>
  );
}

function Sleeve({ plates, className = "" }: { plates: number[]; className?: string }) {
  return (
    <div className={`relative flex h-full min-w-0 flex-1 items-center gap-px ${className}`}>
      <span className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-r bg-silver" />
      <span className="relative h-7 w-2 shrink-0 rounded-sm bg-silver" />
      {plates.map((plate, i) => (
        <span
          key={`${i}-${plate}`}
          className={`relative rounded-sm bg-linear-to-b from-white/15 to-black/25 transition duration-300 starting:translate-x-4 starting:opacity-0 motion-reduce:transition-none ${plateStyles[plate].size} ${plateStyles[plate].color}`}
        />
      ))}
    </div>
  );
}
