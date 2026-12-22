import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { ModalButton } from "@/components/ui/modal";
import { LiftDetail } from "@/features/lifts/components/lift-detail";
import type { LeaderboardEntry } from "../types";
import { RankBadge } from "./rank-badge";

export function Podium({ entries, meId }: { entries: LeaderboardEntry[]; meId: number }) {
  return (
    <div className="grid grid-cols-3 items-end gap-2 pt-4 md:gap-4 md:pt-6">
      {[2, 1, 3].map((rank) => (
        <Place key={rank} rank={rank} entry={entries[rank - 1]} meId={meId} />
      ))}
    </div>
  );
}

function Place({ rank, entry, meId }: { rank: number; entry?: LeaderboardEntry; meId: number }) {
  const isFirst = rank === 1;
  const card = `flex min-w-0 flex-col items-center gap-1 rounded-xl border px-2 text-center md:px-4 ${
    isFirst
      ? "border-accent bg-surface-high py-5 md:py-7"
      : `bg-surface ${rank === 2 ? "border-[#c3ccd9] py-4 md:py-5" : "border-[#c58f61] py-3 md:py-4"}`
  }`;

  if (!entry) {
    return (
      <div className={card}>
        <RankBadge rank={rank} />
        <p className={`grid place-items-center text-sm text-muted ${isFirst ? "min-h-36 md:min-h-42" : "min-h-32 md:min-h-38"}`}>
          Open
        </p>
      </div>
    );
  }

  const isMe = entry.userId === meId;
  return (
    <div className={card}>
      <RankBadge rank={rank} />
      <Link
        href={isMe ? "/profile" : `/users/${entry.userId}`}
        className={`mt-2 flex w-full flex-col items-center gap-1 font-medium transition-colors hover:text-accent ${
          isFirst ? "text-base text-accent md:text-lg" : "text-sm md:text-base"
        }`}
      >
        <Avatar
          src={entry.user.profileImage}
          alt=""
          className={isFirst ? "size-14 md:size-16" : "size-12 md:size-14"}
        />
        <span className="max-w-full truncate">{isMe ? "You" : entry.user.username}</span>
      </Link>
      <ModalButton
        label={`${entry.weight} kg for ${entry.reps} reps by ${entry.user.username}`}
        wide
        className="flex min-h-11 w-full flex-col items-center justify-center rounded-lg tabular-nums transition-colors hover:bg-foreground/5"
        trigger={
          <>
            <span
              className={`whitespace-nowrap font-display ${
                isFirst ? "text-2xl text-accent md:text-4xl" : "text-xl md:text-3xl"
              }`}
            >
              {entry.weight}
              <span className="ml-0.5 text-xs">kg</span>
            </span>
            <span className="text-xs text-muted md:text-sm">
              {entry.reps} {entry.reps === 1 ? "rep" : "reps"}
            </span>
          </>
        }
      >
        <LiftDetail lift={entry} isOwner={isMe} />
      </ModalButton>
    </div>
  );
}
