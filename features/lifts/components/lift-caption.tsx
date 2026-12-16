"use client";

import { useEffect, useRef, useState } from "react";

export function LiftCaption({
  username,
  caption,
}: {
  username: string;
  caption: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  useEffect(() => {
    const paragraph = ref.current!;
    const observer = new ResizeObserver(() =>
      setClamped(paragraph.scrollHeight > paragraph.clientHeight),
    );
    observer.observe(paragraph);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <p
        ref={ref}
        className={`whitespace-pre-line break-words text-base leading-6 ${expanded ? "" : "line-clamp-3"}`}
      >
        <span className="font-semibold">{username}:</span> {caption}
      </p>
      {clamped && !expanded && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="min-h-11 text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          more
        </button>
      )}
    </div>
  );
}
