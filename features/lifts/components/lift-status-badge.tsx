import { Icon } from "@/components/ui/icon";
import type { LiftStatus } from "../types";

export const statusBadge = {
  verified: {
    glyph: <Icon name="verified" className="size-4 fill-current stroke-none" />,
    color: "text-accent",
  },
  pending: { glyph: "◷", color: "text-muted" },
  rejected: { glyph: "⊘", color: "text-danger" },
  revoked: { glyph: "↺", color: "text-warning" },
} satisfies Record<LiftStatus, { glyph: React.ReactNode; color: string }>;

export function LiftStatusBadge({ status }: { status: LiftStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg bg-surface-high px-3 py-1.5 text-xs capitalize ${statusBadge[status].color}`}
    >
      <span>{statusBadge[status].glyph}</span>
      {status}
    </span>
  );
}
