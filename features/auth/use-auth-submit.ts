import { useState, useTransition } from "react";
import { errorMessage } from "@/lib/api";

// Unlike useSubmit, pending clears after success, once the next page is ready.
export function useAuthSubmit() {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function run(action: () => Promise<void>) {
    setError("");
    startTransition(async () => {
      try {
        await action();
      } catch (err) {
        setError(errorMessage(err));
      }
    });
  }

  return { error, setError, pending, run };
}
