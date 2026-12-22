"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";

const reducedMotion = { "(prefers-reduced-motion: reduce)": { duration: 0 } };

export function ExerciseSlider({
  exerciseNames,
  index,
  onSelect,
  renderSlide,
  className,
  arrowClassName,
}: {
  exerciseNames: string[];
  index: number;
  onSelect: (index: number) => void;
  renderSlide: (name: string) => React.ReactNode;
  className: string;
  arrowClassName: string;
}) {
  const [startIndex] = useState(index);
  const [viewportRef, embla] = useEmblaCarousel({
    loop: true,
    startIndex,
    breakpoints: reducedMotion,
  });
  const count = exerciseNames.length;

  useEffect(() => {
    if (!embla) return;
    const handleSelect = () => onSelect(embla.selectedScrollSnap());
    embla.on("select", handleSelect);
    return () => {
      embla.off("select", handleSelect);
    };
  }, [embla, onSelect]);

  useEffect(() => {
    if (embla && embla.selectedScrollSnap() !== index) embla.scrollTo(index, true);
  }, [embla, index]);

  return (
    <div className={`relative grid grid-cols-1 overflow-hidden ${className}`}>
      <div ref={viewportRef} className="overflow-hidden">
        <div
          className="flex h-full touch-pan-y touch-pinch-zoom"
          style={{ transform: `translateX(${startIndex * -100}%)` }}
        >
          {exerciseNames.map((name) => (
            <div key={name} className="relative min-w-0 flex-[0_0_100%]">
              {renderSlide(name)}
            </div>
          ))}
        </div>
      </div>
      <ArrowButton
        label={`Show ${exerciseNames[(index + count - 1) % count]}`}
        className={`left-2 -scale-x-100 md:left-4 ${arrowClassName}`}
        onClick={() => embla?.scrollPrev()}
      />
      <ArrowButton
        label={`Show ${exerciseNames[(index + 1) % count]}`}
        className={`right-2 md:right-4 ${arrowClassName}`}
        onClick={() => embla?.scrollNext()}
      />
    </div>
  );
}

function ArrowButton({
  label,
  className,
  onClick,
}: {
  label: string;
  className: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`group absolute grid size-11 place-items-center rounded-lg ${className}`}
    >
      <svg
        viewBox="0 0 16 28"
        className="h-7 drop-shadow-[0_2px_3px_rgb(0_0_0/0.6)] transition-transform duration-200 ease-out group-hover:translate-x-1 group-active:translate-x-1.5 motion-reduce:transition-none md:h-9"
      >
        <path d="M0 0h5l11 14h-5Z" className="fill-accent" />
        <path d="M16 14 5 28H0l11-14Z" className="fill-[#b8935a]" />
      </svg>
    </button>
  );
}
