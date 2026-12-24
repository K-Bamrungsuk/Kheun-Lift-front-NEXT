type Lift = { weight: number; reps: number };

export function leadText(me: Lift, below: Lift) {
  if (me.weight > below.weight) return `${Number((me.weight - below.weight).toFixed(1))} kg lead`;
  const reps = me.reps - below.reps;
  if (reps === 0) return "Tied, you logged first";
  return `${reps} ${reps === 1 ? "rep" : "reps"} lead`;
}
