import { ExerciseImage } from "@/features/leaderboards/components/exercise-image";
import { ExerciseSlider } from "@/features/leaderboards/components/exercise-slider";

export function TargetCard({
  exerciseNames,
  index,
  onSelect,
  children,
}: {
  exerciseNames: string[];
  index: number;
  onSelect: (index: number) => void;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col overflow-hidden rounded-[20px] border border-accent/30 bg-surface lg:row-span-2 lg:h-[40.5rem]">
      <ExerciseSlider
        exerciseNames={exerciseNames}
        index={index}
        onSelect={onSelect}
        className="min-h-56 flex-1"
        arrowClassName="top-2/5"
        renderSlide={(name) => (
          <>
            <ExerciseImage
              name={name}
              sizes="(min-width: 1280px) 950px, (min-width: 1024px) 680px, 100vw"
              className="absolute inset-0 h-full"
            />
            <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-surface" />
          </>
        )}
      />
      <div className="relative -mt-8 grid gap-5 px-6 pb-6 lg:px-8 lg:pb-8">
        {children}
      </div>
    </section>
  );
}
