"use client";

import { useState, type ComponentProps } from "react";
import { FormField } from "./FormField";

type PasswordFieldProps = Omit<ComponentProps<typeof FormField>, "type" | "action">;

// A FormField with an eye button to show or hide the password.
export function PasswordField(props: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <FormField
      {...props}
      type={isVisible ? "text" : "password"}
      action={
        <button
          type="button"
          onClick={() => setIsVisible((v) => !v)}
          aria-label={isVisible ? "Hide password" : "Show password"}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full text-muted"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {isVisible && <path d="M4 4l16 16" />}
          </svg>
        </button>
      }
    />
  );
}