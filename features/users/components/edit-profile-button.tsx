import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { Panel } from "@/components/ui/panel";
import { ProfileForm } from "../forms/profile-form";
import type { User } from "../types";

export function EditProfileButton({ user }: { user: User }) {
  return (
    <ModalButton
      label="Edit profile"
      labelledBy="edit-profile-title"
      className="absolute right-3 top-3 grid size-11 place-items-center rounded-xl border-2 border-border text-muted transition-colors hover:bg-surface-high hover:text-foreground"
      trigger={<Icon name="pencil" className="size-5" />}
    >
      <Panel id="edit-profile-title" title="Edit profile">
        <ProfileForm user={user} />
      </Panel>
    </ModalButton>
  );
}
