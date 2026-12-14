"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const STEP_TOPS = [54, 44, 34, 24];

export function WorkingOverlay({ label }: { label: string }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      aria-label={label}
      closedby="none"
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      onKeyDown={(event) => event.stopPropagation()}
      className="working-overlay m-auto bg-transparent text-center outline-none backdrop:bg-background/60 backdrop:backdrop-blur-md"
    >
      <DumbbellStairs />
      <p className="mt-3 font-display text-xs uppercase tracking-[0.2em] text-muted">
        {label}
      </p>
    </dialog>,
    document.body,
  );
}

function DumbbellStairs() {
  return (
    <svg className="w-48" viewBox="0 0 120 72" aria-hidden="true">
      <line x1="4" y1="66.5" x2="116" y2="66.5" className="stroke-border" strokeLinecap="round" />
      {STEP_TOPS.map((top, i) => (
        <g key={top}>
          <rect x={10 + i * 26} y={top} width="20" height={66 - top} rx="3" className="fill-surface-high" />
          <rect x={10 + i * 26} y={top} width="20" height={66 - top} rx="3" className={`step-lit-${i} fill-accent`} />
        </g>
      ))}
      <g className="db-x">
        <g className="db-y">
          <g className="db-squash">
            <g className="db-spin">
              <Dumbbell />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}

function Dumbbell() {
  return (
    <>
      <rect x="-5" y="-1" width="10" height="2" rx="1" className="fill-accent" />
      {[-2.6, -0.3, 2].map((x) => (
        <rect key={x} x={x} y="-1" width=".6" height="2" fill="#a88a55" />
      ))}
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <rect x="4.8" y="-1.9" width="1.4" height="3.8" rx=".5" fill="#c9a96d" />
          <rect x="6.2" y="-5" width="3.6" height="10" rx="1.2" className="fill-accent" />
          <rect x="7.6" y="-3.8" width=".8" height="7.6" rx=".4" fill="#a88a55" />
          <rect x="9.8" y="-3.4" width="2" height="6.8" rx=".8" className="fill-accent" />
        </g>
      ))}
    </>
  );
}
