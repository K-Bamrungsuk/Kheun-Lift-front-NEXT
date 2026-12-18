import { ExerciseSlider } from "./exercise-slider";

export function TargetCard({
  labelledBy,
  exerciseNames,
  slide,
  onMove,
  children,
}: {
  labelledBy: string;
  exerciseNames: string[];
  slide: number;
  onMove: (slide: number) => void;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className="flex flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-surface lg:row-span-2 lg:h-[40.5rem]"
    >
      <ExerciseSlider exerciseNames={exerciseNames} slide={slide} onMove={onMove} />
      <div aria-live="polite" className="relative -mt-8 grid gap-5 px-6 pb-6 lg:px-8 lg:pb-8">
        {children}
      </div>
    </section>
  );
}
