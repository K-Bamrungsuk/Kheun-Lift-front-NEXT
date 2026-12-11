export function bodyWeightMultiple(lift: { weight: number; bodyWeight: number | null }) {
  if (!lift.bodyWeight || lift.bodyWeight <= 0) return null;
  return `${(lift.weight / lift.bodyWeight).toFixed(1)}× BW`;
}
