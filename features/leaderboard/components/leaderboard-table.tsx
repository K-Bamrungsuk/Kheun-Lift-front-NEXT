import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { LiftDetail } from "@/features/lifts/components/lift-detail";
import { LiftValue } from "@/features/lifts/components/lift-value";
import { formatLiftDate, formatLiftTime } from "@/features/lifts/format-lift-date";
import type { LeaderboardEntry } from "../types";
import { RankBadge } from "./rank-badge";

export function LeaderboardTable({
  entries,
  meId,
  caption,
}: {
  entries: LeaderboardEntry[];
  meId: number;
  caption: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-surface">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-border bg-surface-low text-[10px] uppercase tracking-widest text-muted">
          <tr>
            <th scope="col" className="w-16 px-3 py-4 font-medium md:px-5">
              Rank
            </th>
            <th scope="col" className="px-3 py-4 font-medium md:px-5">
              Athlete
            </th>
            <th scope="col" className="hidden px-3 py-4 text-right font-medium sm:table-cell md:px-5">
              Logged
            </th>
            <th scope="col" className="px-3 py-4 text-right font-medium md:px-5">
              Best lift
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {entries.map((entry) => {
            const isMe = entry.userId === meId;
            const isTop3 = entry.rank <= 3;
            return (
              <tr key={entry.id} className={isMe ? "bg-accent/10" : ""}>
                <td className="px-3 py-3 tabular-nums md:px-5">
                  <RankBadge rank={entry.rank} />
                </td>
                <th scope="row" className={`px-3 py-3 md:px-5 ${isTop3 ? "font-bold" : "font-medium"}`}>
                  <Link
                    href={isMe ? "/profile" : `/users/${entry.userId}`}
                    className="inline-flex min-h-11 items-center gap-3 align-middle"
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
                    {formatLiftDate(entry.createdAt)}
                    {" · "}
                    {formatLiftTime(entry.createdAt)}
                  </time>
                </td>
                <td
                  className={`whitespace-nowrap px-3 py-3 text-right text-base tabular-nums md:px-5 ${isTop3 ? "font-bold" : ""}`}
                >
                  <ModalButton
                    label={`${entry.weight} kg for ${entry.reps} reps by ${entry.user.username}`}
                    labelledBy="lift-title"
                    wide
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface-low px-3 transition-colors hover:border-accent/60 hover:bg-surface-high"
                    trigger={
                      <>
                        <Icon name="play" className="size-3.5 text-accent" />
                        <LiftValue lift={entry} />
                      </>
                    }
                  >
                    <LiftDetail lift={entry} isOwner={isMe} />
                  </ModalButton>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
