"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Field, { type FieldProps } from "./Field";

export default function PasswordField(
  props: Omit<FieldProps, "type" | "rightSlot">,
) {
  const [visible, setVisible] = useState(false);

  return (
    <Field
      {...props}
      type={visible ? "text" : "password"}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}
          className="cursor-pointer text-ink-muted hover:text-ink"
        >
          {visible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      }
    />
  );
}