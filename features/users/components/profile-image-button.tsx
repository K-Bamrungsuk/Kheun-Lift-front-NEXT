import { Avatar } from "@/components/ui/avatar";
import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { Panel } from "@/components/ui/panel";
import { ProfileImageForm } from "../forms/profile-image-form";
import type { User } from "../types";

export function ProfileImageButton({ user }: { user: User }) {
  return (
    <ModalButton
      label="Change profile image"
      labelledBy="image-title"
      className="relative shrink-0 rounded-full"
      trigger={
        <>
          <Avatar src={user.profileImage} alt="" className="size-16" />
          <span className="absolute -bottom-0.5 -right-0.5 grid size-6 place-items-center rounded-full border-2 border-surface bg-accent text-background">
            <Icon name="camera" className="size-3.5" />
          </span>
        </>
      }
    >
      <Panel id="image-title" title="Profile image">
        <ProfileImageForm user={user} />
      </Panel>
    </ModalButton>
  );
}
