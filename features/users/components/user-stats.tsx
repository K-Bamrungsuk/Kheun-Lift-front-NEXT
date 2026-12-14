import { Icon } from "@/components/ui/icon";
import type { UserProfile } from "../types";

export function UserStats({ user }: { user: UserProfile }) {
  // UTC because Go stores birthdays at UTC midnight; local time would show the day before in some zones.
  const born = user.dateOfBirth
    ? new Date(user.dateOfBirth).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "—";

  return (
    <dl className="grid grid-cols-2 gap-2.5">
      <Stat icon="user" label="Gender">
        <span className="capitalize">{user.gender ?? "—"}</span>
      </Stat>
      <Stat icon="weight" label="Body weight">
        {user.bodyWeight != null ? `${user.bodyWeight} kg` : "—"}
      </Stat>
      <Stat label="Height">
        {user.height != null ? `${user.height} cm` : "—"}
      </Stat>
      <Stat label="Born">{born}</Stat>
    </dl>
  );
}

function Stat({
  icon,
  label,
  children,
}: {
  icon?: React.ComponentProps<typeof Icon>["name"];
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg bg-surface-high p-3">
      <dt className="flex items-center gap-1.5 text-xs text-muted">
        {icon && <Icon name={icon} className="size-4" />}
        {label}
      </dt>
      <dd className="mt-2 text-sm">{children}</dd>
    </div>
  );
}
