import { cn } from "@/lib/utils/cn";

export default function AuthCard({
  size = "sm",
  className,
  children,
}: {
  size?: "sm" | "lg";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "w-full rounded-3xl bg-surface p-8 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-10",
        size === "sm" ? "max-w-110" : "max-w-160",
        className,
      )}
    >
      {children}
    </div>
  );
}