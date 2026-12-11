const medals = [
  "bg-accent text-background",
  "bg-[#c3ccd9] text-background",
  "bg-[#c58f61] text-background",
];
const rankStyle = (rank: number) =>
  medals[rank - 1] ??
  (rank <= 5 ? "border border-accent text-accent" : "text-muted");

export function RankBadge({ rank }: { rank: number }) {
  return (
    <span
      className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold tabular-nums ${rankStyle(rank)}`}
    >
      {rank}
    </span>
  );
}
