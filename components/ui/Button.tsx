import Link from "next/link";
import { Loader2 } from "lucide-react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import { cn } from "@/lib/utils/cn";

const variants = {
  primary: "bg-brand text-ink-inverse hover:bg-brand-700 disabled:bg-brand-300",
  secondary:
    "bg-brand-soft text-brand-700 hover:bg-brand-100 disabled:bg-slate-100 disabled:text-slate-400",
  outline:
    "border border-line bg-surface text-ink hover:bg-slate-50 disabled:bg-slate-50 disabled:text-slate-400",
  ghost: "text-ink hover:bg-slate-100 disabled:text-slate-400",
  link: "h-auto px-0 text-brand underline-offset-4 hover:underline disabled:text-slate-400",
} as const;

const sizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-5 text-base",
} as const;

type CommonProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    loading?: boolean;
  };

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    isExternal?: boolean;
  };

function getClassName(
  variant: keyof typeof variants,
  size: keyof typeof sizes,
  className?: string,
) {
  return cn(
    "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
    "disabled:pointer-events-none",
    sizes[size],
    variants[variant],
    className,
  );
}

export default function Button(props: ButtonProps | LinkProps) {
  // Sebagai link (<a> atau next/link)
  if (props.href !== undefined) {
    const {
      variant = "primary",
      size = "md",
      leftIcon,
      rightIcon,
      className,
      children,
      isExternal,
      href,
      ...rest
    } = props;

    const classes = getClassName(variant, size, className);
    const content = (
      <>
        {leftIcon}
        {children}
        {rightIcon}
      </>
    );

    if (isExternal) {
      return (
        <a
          {...rest}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link {...rest} href={href} className={classes}>
        {content}
      </Link>
    );
  }

  // Sebagai <button>
  const {
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    className,
    children,
    type = "button",
    loading = false,
    disabled,
    ...rest
  } = props;

  return (
    <button
      {...rest}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={getClassName(variant, size, className)}
>
      {loading ? (
        <Loader2 className="size-4 animate-spin" aria-hidden />
      ) : (
        leftIcon
      )}
      {children}
      {rightIcon}
    </button>
  );
}