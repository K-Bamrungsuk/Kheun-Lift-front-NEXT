import { useState } from "react";
import { errorMessage } from "@/lib/api";

export function useSubmit() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function run(action: () => Promise<void>) {
    setPending(true);
    setError("");
    try {
      await action();
    } catch (err) {
      setError(errorMessage(err));
      setPending(false);
    }
  }

  return { error, pending, run };
}
