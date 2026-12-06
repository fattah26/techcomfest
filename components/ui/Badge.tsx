import type { HTMLAttributes, ReactNode } from "react";

type BadgeVariant = "primary" | "soft" | "floating";
type DotColor = "green" | "blue";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {

  variant?: BadgeVariant;
  dot?: DotColor;
  icon?: ReactNode;
  children: ReactNode;
}

const base = "inline-flex items-center whitespace-nowrap select-none";

const variants: Record<BadgeVariant, string> = {
  primary:
    "h-8 gap-2 rounded-full bg-[#DBEAFE] px-4 text-xs font-semibold text-[#1D4ED8]",
  soft: "h-[23px] gap-1.5 rounded-full bg-[#EFF6FF] px-3 text-xs font-semibold text-[#2563EB]",
  floating:
    "gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-ink shadow-[0_10px_28px_rgba(15,23,42,0.08)]",
};

const dots: Record<DotColor, string> = {
  green: "bg-[#16A34A]",
  blue: "bg-[#3B82F6]",
};

export default function Badge({
  variant = "primary",
  dot,
  icon,
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`${base} ${variants[variant]} ${className}`.trim()}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={`size-2.5 shrink-0 rounded-full ${dots[dot]}`}
        />
      )}
      {icon}
      {children}
    </span>
  );
}