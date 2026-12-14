"use client";

import { useState } from "react";
import { Field } from "./field";
import { Icon } from "./icon";

export function PasswordField(
  props: Omit<React.ComponentProps<typeof Field>, "type" | "style">,
) {
  const [shown, setShown] = useState(false);
  return (
    <div className="relative">
      <Field
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        {...props}
        type={shown ? "text" : "password"}
        style={{ paddingRight: "3rem" }}
      />
      <button
        type="button"
        onClick={() => setShown(!shown)}
        aria-label="Show password"
        aria-pressed={shown}
        className="absolute bottom-0 right-0 flex size-12 items-center justify-center text-muted"
      >
        <Icon name={shown ? "eyeOff" : "eye"} />
      </button>
    </div>
  );
}
