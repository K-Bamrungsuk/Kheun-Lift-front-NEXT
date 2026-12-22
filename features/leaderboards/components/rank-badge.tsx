const medals = [
  "bg-accent text-background",
  "bg-[#c3ccd9] text-background",
  "bg-[#c58f61] text-background",
];
function rankStyle(rank: number) {
  if (rank <= 3) return medals[rank - 1];
  if (rank === 4) return "border border-accent text-accent";
  if (rank === 5) return "border border-[#c3ccd9] text-[#c3ccd9]";
  return "text-muted";
}

export function RankBadge({ rank }: { rank: number }) {
  return (
    <span
      className={`grid size-11 shrink-0 place-items-center rounded-full text-xl font-display leading-none tabular-nums ${rankStyle(rank)}`}
    >
      {rank}
    </span>
  );
}
