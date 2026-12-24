import { Icon } from "@/components/ui/icon";
import { statusBadge } from "@/features/lifts/components/lift-status-badge";

export const countBadge = {
  ...statusBadge,
  deleted: { glyph: <Icon name="x" className="size-4" />, color: "text-muted" },
};
