"use client";

import { useState } from "react";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { ApiError, errorMessage } from "@/lib/api";
import { logout } from "../api";

const menuItemClass =
  "w-full justify-between rounded-lg px-3 text-left hover:bg-surface-high focus-visible:outline-offset-0";
const buttonClass =
  "min-w-34 shrink-0 justify-center gap-2 rounded-xl border border-border px-4 font-medium hover:border-accent hover:bg-accent hover:text-background";

export function LogoutButton({ inMenu = false }: { inMenu?: boolean }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);
    setError("");
    try {
      await logout();
    } catch (err) {
      const alreadyLoggedOut = err instanceof ApiError && err.status === 401;
      if (!alreadyLoggedOut) {
        setError(errorMessage(err));
        setPending(false);
        return;
      }
    }
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full load drops the old user's state that Activity keeps
    window.location.href = "/login";
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className={`flex min-h-11 items-center text-sm transition-colors disabled:opacity-60 ${inMenu ? menuItemClass : buttonClass}`}
      >
        Log out
      </button>
      {pending && <WorkingOverlay label="Logging out" />}
      {error && (
        <p role="alert" className={`text-sm text-danger ${inMenu ? "px-3 pb-2" : "w-full"}`}>
          {error}
        </p>
      )}
    </>
  );
}
