import Image from "next/image";

const fileName = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function AchievementImage({ name = "locked", className }: { name?: string; className: string }) {
  return (
    <Image
      src={`/achievements/${fileName(name)}.png`}
      alt=""
      width={26}
      height={26}
      unoptimized
      className={`shrink-0 [image-rendering:pixelated] ${className}`}
    />
  );
}
