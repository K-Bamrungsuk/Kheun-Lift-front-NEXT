// shortcut: assumes 2.5 kg is the smallest jump, change it if micro plates are used.
const PLATE_JUMP = 2.5;

type Target = { weight: number; reps: number };

// Go ranks by weight, then reps, then the earlier lift, so a tie never passes.
export const passTarget = ({ weight, reps }: Target): [Target, Target] => [
  { weight, reps: reps + 1 },
  { weight: weight + PLATE_JUMP, reps: 1 },
];

export function toPass(me: Target, above: Target) {
  if (above.weight > me.weight) return `${Number((above.weight - me.weight).toFixed(1))} kg`;
  const reps = above.reps - me.reps + 1;
  return `${reps} more ${reps === 1 ? "rep" : "reps"}`;
}

export function leadText(me: Target, below: Target) {
  if (me.weight > below.weight) return `${Number((me.weight - below.weight).toFixed(1))} kg lead`;
  const reps = me.reps - below.reps;
  if (reps === 0) return "Tied, you logged first";
  return `${reps} ${reps === 1 ? "rep" : "reps"} lead`;
}
