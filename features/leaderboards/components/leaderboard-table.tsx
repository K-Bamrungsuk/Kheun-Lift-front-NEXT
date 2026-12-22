import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { formatLiftDateTime } from "@/features/lifts/format-lift-date";
import type { LeaderboardEntry } from "../types";
import { LiftButton } from "./lift-button";
import { RankBadge } from "./rank-badge";

export function LeaderboardTable({
  entries,
  meId,
}: {
  entries: LeaderboardEntry[];
  meId: number;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-surface">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-surface-low text-[10px] uppercase tracking-widest text-muted">
          <tr>
            <th className="w-16 px-3 py-4 font-medium md:px-5">
              Rank
            </th>
            <th className="px-3 py-4 font-medium md:px-5">
              Lifter
            </th>
            <th className="hidden px-3 py-4 text-right font-medium sm:table-cell md:px-5">
              Logged
            </th>
            <th className="px-3 py-4 text-right font-medium md:px-5">
              Best lift
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {entries.map((entry) => (
            <LeaderboardRow key={entry.id} entry={entry} isMe={entry.userId === meId} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LeaderboardRow({ entry, isMe }: { entry: LeaderboardEntry; isMe: boolean }) {
  return (
    <tr className={isMe ? "bg-accent/10" : ""}>
      <td className="px-3 py-3 md:px-5">
        <RankBadge rank={entry.rank} />
      </td>
      <th className="px-3 py-3 font-medium md:px-5">
        <Link
          href={isMe ? "/profile" : `/users/${entry.userId}`}
          className="inline-flex min-h-11 items-center gap-3 align-middle transition-colors hover:text-accent"
        >
          <Avatar src={entry.user.profileImage} alt="" className="size-9 max-sm:hidden" />
          <span className="break-all">
            {entry.user.username}
          </span>
        </Link>
        {isMe && (
          <span className="ml-2 rounded bg-surface-high px-1.5 py-1 align-middle text-[9px] uppercase text-accent">
            You
          </span>
        )}
      </th>
      <td className="hidden whitespace-nowrap px-3 py-3 text-right text-xs tabular-nums text-muted sm:table-cell md:px-5">
        <time dateTime={entry.createdAt}>
          {formatLiftDateTime(entry.createdAt)}
        </time>
      </td>
      <td className="whitespace-nowrap px-3 py-3 text-right text-base tabular-nums md:px-5">
        <LiftButton lift={entry} isOwner={isMe} />
      </td>
    </tr>
  );
}
