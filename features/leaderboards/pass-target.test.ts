import { expect, test } from "vitest";
import { leadText, passTarget, passText } from "./pass-target";

// Go's order: more weight wins, then more reps; an exact tie keeps the earlier lift ahead.
const beats = (a: { weight: number; reps: number }, b: { weight: number; reps: number }) =>
  a.weight > b.weight || (a.weight === b.weight && a.reps > b.reps);

test.each([
  { weight: 100, reps: 1 },
  { weight: 142.5, reps: 5 },
])("both targets pass $weight kg × $reps", (above) => {
  for (const target of passTarget(above)) expect(beats(target, above)).toBe(true);
});

test("the targets are one more rep, or one plate jump at a single rep", () => {
  expect(passTarget({ weight: 100, reps: 3 })).toEqual([
    { weight: 100, reps: 4 },
    { weight: 102.5, reps: 1 },
  ]);
});

test.each([
  [{ weight: 102.5, reps: 1 }, "2.5 kg"],
  [{ weight: 102.5, reps: 2 }, "5 kg"],
  [{ weight: 100, reps: 3 }, "2 more reps"],
  [{ weight: 100, reps: 2 }, "1 more rep"],
])("from 100 kg × 2, passing %o takes %s", (above, text) => {
  expect(passText({ weight: 100, reps: 2 }, above)).toBe(text);
});

test.each([
  [{ weight: 92.5, reps: 5 }, "7.5 kg lead"],
  [{ weight: 100, reps: 1 }, "1 rep lead"],
  [{ weight: 100, reps: 2 }, "Tied, you logged first"],
])("100 kg × 2 over %o is %s", (below, text) => {
  expect(leadText({ weight: 100, reps: 2 }, below)).toBe(text);
});
