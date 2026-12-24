import { expect, test } from "vitest";
import { leadText } from "./lead-text";

test.each([
  [{ weight: 92.5, reps: 5 }, "7.5 kg lead"],
  [{ weight: 100, reps: 1 }, "1 rep lead"],
  [{ weight: 100, reps: 2 }, "Tied, you logged first"],
])("100 kg × 2 over %o is %s", (below, text) => {
  expect(leadText({ weight: 100, reps: 2 }, below)).toBe(text);
});
