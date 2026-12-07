import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackLink({
  href = "/",
  children = "Kembali ke beranda",
  className,
}: {
  href?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`absolute left-6 top-6 inline-flex items-center gap-2 text-body font-medium text-ink-muted transition-colors hover:text-brand lg:left-10 lg:top-8${className ? ` ${className}` : ""}`}
    >
      <ArrowLeft className="size-4" />
      {children}
    </Link>
  );
}
