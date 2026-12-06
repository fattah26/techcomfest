import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
  rightSlot?: ReactNode;
  wrapperClassName?: string;
};

export default function Field({
  label,
  error,
  hint,
  rightSlot,
  wrapperClassName,
  className,
  id,
  ...inputProps
}: FieldProps) {
  const fieldId = id ?? inputProps.name;
  const describedBy = error
    ? `${fieldId}-error`
    : hint
      ? `${fieldId}-hint`
      : undefined;

  return (
    <div className={wrapperClassName}>
      <label htmlFor={fieldId} className="mb-2 block text-body font-medium text-ink">
        {label}
      </label>
      <div className="relative">
        <input
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={cn(
            "h-11 w-full rounded-xl border bg-surface px-4 text-body text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2",
            error
              ? "border-danger focus:border-danger focus:ring-danger/20"
              : "border-line focus:border-brand focus:ring-brand/20",
            rightSlot && "pr-12",
            className,
          )}
          {...inputProps}
        />
        {rightSlot && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightSlot}</div>
        )}
      </div>
      {error ? (
        <p id={`${fieldId}-error`} role="alert" className="mt-1.5 text-body-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${fieldId}-hint`} className="mt-1.5 text-body-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}