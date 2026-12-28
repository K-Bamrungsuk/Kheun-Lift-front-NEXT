"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { ModalButton } from "@/components/ui/modal";
import { Panel } from "@/components/ui/panel";
import { SectionHeader } from "@/components/ui/section-header";
import { STEP } from "../attempt";

const repTargets = [5, 8, 10];
const LIMIT = 999;

const repFactor = (reps: number) => (reps === 1 ? 1 : 1 + reps / 30);

const withinLimit = (value: string) => (Number(value) > LIMIT ? String(LIMIT) : value);

export function EstimatedMax({
  lift = { weight: 60, reps: 5 },
}: {
  lift?: { weight: number; reps: number };
}) {
  const [weight, setWeight] = useState(withinLimit(String(lift.weight)));
  const [reps, setReps] = useState(String(lift.reps));

  const isValid = Number(weight) > 0 && Number(reps) >= 1;
  const max = Math.min(Number(weight) * repFactor(Number(reps)), LIMIT);

  return (
    <section>
      <div className="flex items-center">
        <SectionHeader title="Estimated 1RM" />
        <AboutMax />
      </div>
      <div className="mt-1 space-y-5 rounded-xl bg-surface p-5">
        <div className="grid grid-cols-2 gap-4">
          <Field
            id="max-weight"
            label="Weight (kg)"
            type="number"
            inputMode="decimal"
            min="0.5"
            step="0.5"
            value={weight}
            onChange={(event) => setWeight(withinLimit(event.target.value))}
          />
          <Field
            id="max-reps"
            label="Reps"
            type="number"
            inputMode="numeric"
            min="1"
            value={reps}
            onChange={(event) => setReps(withinLimit(event.target.value))}
          />
        </div>
        <div>
          <p className="text-sm text-muted">You could lift about</p>
          <p className="mt-1 font-display text-4xl tabular-nums text-accent">
            {isValid ? Math.round(max * 2) / 2 : "—"}
            <span className="ml-1 text-lg text-muted">kg for 1 rep</span>
          </p>
        </div>
        <ul className="grid grid-cols-3 gap-2.5 text-center tabular-nums">
          {repTargets.map((target) => (
            <li key={target} className="rounded-lg bg-surface-low p-3">
              <p className="text-xs text-muted">{target} reps</p>
              <p className="mt-1 font-display text-xl">
                {isValid ? Math.round(max / repFactor(target) / STEP) * STEP : "—"}
                <span className="ml-0.5 text-xs text-muted">kg</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AboutMax() {
  return (
    <ModalButton
      label="About estimated 1RM"
      className="grid size-11 place-items-center text-muted transition-colors hover:text-accent"
      trigger={
        <span className="grid size-4 place-items-center rounded-full border border-current text-[10px] font-semibold leading-none">
          ?
        </span>
      }
    >
      <Panel title="What is a 1RM?">
        <div className="space-y-3 text-sm leading-6 text-muted">
          <p>Your one-rep max (1RM) is the most weight you can lift once.</p>
          <p>
            Enter a weight and how many reps you did with it. The card estimates your 1RM, and what
            you could lift for 5, 8 and 10 reps.
          </p>
          <p>Use it to choose your next attempt without testing a true max.</p>
          <p>
            It is only an estimate, and less accurate above 10 reps. Nothing you type here is saved.
          </p>
        </div>
      </Panel>
    </ModalButton>
  );
}
