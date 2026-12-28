import { ModalButton } from "@/components/ui/modal";
import { Panel } from "@/components/ui/panel";
import { SectionHeader } from "@/components/ui/section-header";
import { LogLiftButton } from "@/features/lifts/components/log-lift-button";
import type { Lift } from "@/features/lifts/types";
import { ProfileForm } from "@/features/users/forms/profile-form";
import { isProfileComplete } from "@/features/users/is-profile-complete";
import type { User } from "@/features/users/types";

export function GetStarted({ user, lifts }: { user: User; lifts: Lift[] }) {
  const steps = [
    { text: "Create your account", done: true },
    {
      text: "Add your gender and body weight",
      done: isProfileComplete(user),
      action: <EditProfile user={user} />,
    },
    { text: "Log your first lift", done: lifts.length > 0, action: <LogLiftButton className="" /> },
    { text: "Get it verified by an admin", done: false },
  ];
  const current = steps.findIndex((step) => !step.done);

  return (
    <section className="space-y-3 rounded-[20px] bg-surface p-5 md:p-8">
      <SectionHeader title="Get started" />
      <ol className="space-y-1">
        {steps.map(({ text, done, action }, i) => (
          <li key={text} className="flex min-h-11 items-center gap-3">
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-full border text-sm tabular-nums ${done ? "border-accent bg-accent/10 text-accent" : "border-border text-muted"}`}
            >
              {done ? "✓" : i + 1}
            </span>
            <span className={`flex-1 ${i === current ? "" : "text-muted"}`}>{text}</span>
            {i === current && action}
          </li>
        ))}
      </ol>
    </section>
  );
}

function EditProfile({ user }: { user: User }) {
  return (
    <ModalButton
      label="Edit profile"
      className="flex min-h-11 items-center rounded-lg border border-accent/40 px-4 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-accent hover:text-background"
      trigger="Edit profile"
    >
      <Panel title="Edit profile">
        <ProfileForm user={user} />
      </Panel>
    </ModalButton>
  );
}
