"use client";

import { useState } from "react";

export function CodeField() {
  const [code, setCode] = useState("");

  return (
    <div>
      <label htmlFor="code" className="text-sm text-muted">
        6-digit code
      </label>
      <div className="group relative mt-2 grid grid-cols-6 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className={`grid h-14 place-items-center rounded-lg border border-border bg-background text-xl font-semibold tabular-nums transition-colors ${
              i === Math.min(code.length, 5) ? "group-focus-within:border-accent" : ""
            }`}
          >
            {code[i]}
          </span>
        ))}
        <input
          id="code"
          name="code"
          required
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{6}"
          title="6 digits"
          value={code}
          onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
          onSelect={({ currentTarget: input }) =>
            input.setSelectionRange(input.value.length, input.value.length)
          }
          className="absolute inset-0 text-base opacity-0"
        />
      </div>
    </div>
  );
}
