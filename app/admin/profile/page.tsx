import { requireAdmin } from "@/features/admin/api-server";
import { ProfileCard } from "@/features/admin/components/profile-card";
import { getMe } from "@/features/users/api-server";
import { AccountSections } from "@/features/users/components/account-sections";
import { ProfileImageButton } from "@/features/users/components/profile-image-button";

export default async function AdminProfilePage() {
  await requireAdmin();
  const me = await getMe();

  return (
    <div className="space-y-6">
      <ProfileCard user={me} label="Admin profile" avatar={<ProfileImageButton user={me} />} />
      <AccountSections />
    </div>
  );
}
