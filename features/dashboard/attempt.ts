export const BAR_WEIGHT = 20;
export const MAX_WEIGHT = 500;
export const STEP = 2.5;
export const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
const EMPTY_BOARD_WEIGHT = 60;

type Lift = { weight: number };
type Standing = { above: Lift | null; me: Lift | null; median: Lift | null };

export function platesPerSide(weight: number) {
  const plates: number[] = [];
  let left = (weight - BAR_WEIGHT) / 2;
  for (const plate of PLATES) {
    while (left >= plate) {
      plates.push(plate);
      left -= plate;
    }
  }
  return plates;
}

export function startWeight(standing: Standing | undefined) {
  const target = standing?.above ?? standing?.me ?? standing?.median;
  if (!target) return EMPTY_BOARD_WEIGHT;
  const next = (Math.floor(target.weight / STEP) + 1) * STEP;
  return Math.min(Math.max(next, BAR_WEIGHT), MAX_WEIGHT);
}

export function rankAt(rivals: Lift[], weight: number) {
  return rivals.filter((rival) => rival.weight >= weight).length + 1;
}
