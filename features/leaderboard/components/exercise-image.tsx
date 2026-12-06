import Image, { type StaticImageData } from "next/image";
import benchPress from "@/public/exercises/bench_press.png";
import squat from "@/public/exercises/barbell_squat.png";
import deadlift from "@/public/exercises/deadlift.png";

// Keys must match the spelling in the Exercise table of the database.
const exerciseImages: Record<string, StaticImageData> = {
  "Squat": squat,
  "Bench Press": benchPress,
  "Deadlift": deadlift,
};

export function ExerciseImage({
  name,
  className,
  sizes = "(min-width: 640px) 540px, 100vw",
}: {
  name: string;
  className: string;
  sizes?: string;
}) {
  const image = exerciseImages[name];
  if (!image) return null;
  return (
    <Image
      src={image}
      alt=""
      quality={90}
      placeholder="blur"
      loading="eager"
      sizes={sizes}
      className={`w-full object-cover ${className}`}
    />
  );
}
