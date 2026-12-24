import { LogoutButton } from "@/features/auth/components/logout-button";
import { DeleteAccountButton } from "./delete-account-button";

export function AccountSections() {
  return (
    <>
      <section className="pt-10">
        <h2 className="mb-2 text-sm font-semibold">Account</h2>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border p-4">
          <div className="flex-1">
            <h3 className="text-sm font-semibold">Log out</h3>
            <p className="mt-0.5 text-sm text-muted">On this device only.</p>
          </div>
          <LogoutButton />
        </div>
      </section>
      <section>
        <h2 className="mb-2 text-sm font-semibold">Danger zone</h2>
        <div className="flex items-center justify-between gap-4 rounded-xl border border-danger/50 p-4">
          <div>
            <h3 className="text-sm font-semibold">Delete account</h3>
            <p className="mt-0.5 text-sm text-muted">This can&apos;t be undone.</p>
          </div>
          <DeleteAccountButton />
        </div>
      </section>
    </>
  );
}
