import { expect, test } from "vitest";
import { platesPerSide, rankAt, startWeight } from "./attempt";

test.each([
  [20, []],
  [110, [25, 20]],
  [107.5, [25, 15, 2.5, 1.25]],
  [220, [25, 25, 25, 25]],
])("%d kg loads %j per side", (weight, plates) => {
  expect(platesPerSide(weight)).toEqual(plates);
});

const none = { above: null, me: null, median: null };

test.each([
  ["the lifter above", { ...none, above: { weight: 107.5 }, me: { weight: 105 } }, 110],
  ["a weight off the 2.5 kg steps", { ...none, above: { weight: 101 } }, 102.5],
  ["your own best when you lead", { ...none, me: { weight: 140 } }, 142.5],
  ["the median when you have no rank", { ...none, median: { weight: 80 } }, 82.5],
  ["a lift lighter than the bar", { ...none, median: { weight: 10 } }, 20],
  ["a lift over the limit, but stops at the limit", { ...none, above: { weight: 600 } }, 500],
])("starts just past %s", (_, standing, weight) => {
  expect(startWeight(standing)).toBe(weight);
});

test("starts at 60 kg with nobody to pass", () => {
  expect(startWeight(none)).toBe(60);
  expect(startWeight(undefined)).toBe(60);
});

test("a rival on the same weight stays ahead", () => {
  const rivals = [{ weight: 120 }, { weight: 110 }, { weight: 100 }];
  expect(rankAt(rivals, 122.5)).toBe(1);
  expect(rankAt(rivals, 110)).toBe(3);
  expect(rankAt(rivals, 90)).toBe(4);
  expect(rankAt([], 60)).toBe(1);
});
