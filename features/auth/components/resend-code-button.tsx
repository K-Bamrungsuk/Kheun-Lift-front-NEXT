"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { errorMessage } from "@/lib/api";
import { forgotPassword } from "../api";

export function ResendCodeButton() {
  const [wait, setWait] = useState(60);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (wait === 0) return;
    const id = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  async function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    const form = event.currentTarget.form;
    if (!form) return;
    const email = String(new FormData(form).get("email"));
    setSending(true);
    try {
      await forgotPassword(email);
      toast.success("If the email has an account, a new code is on its way.");
      setWait(60);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setSending(false);
    }
  }

  return (
    <button
      type="button"
      disabled={wait > 0 || sending}
      onClick={handleClick}
      className="ml-auto flex min-h-11 items-center text-xs font-semibold text-muted transition-colors enabled:hover:text-accent disabled:font-normal tabular-nums"
    >
      {wait > 0 ? `Send a new code in ${wait}s` : "Send a new code"}
    </button>
  );
}
