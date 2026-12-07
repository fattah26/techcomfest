import Link from "next/link";
import { Check } from "lucide-react";
import BackLink from "@/components/ui/BackLink";
import { cn } from "@/lib/utils/cn";

type Props = {
  title: string;
  benefits: readonly string[];
  steps?: readonly { id: number; label: string }[];
  currentStep?: number;
  showBackLink?: boolean;
  backHref?: string;
  backLabel?: React.ReactNode;
  children: React.ReactNode;
};

export default function AuthShell({
  title,
  benefits,
  steps,
  currentStep = 1,
  showBackLink = true,
  backHref,
  backLabel,
  children,
}: Props) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[4fr_6fr]">
      {/* Panel kiri */}
      <aside className="relative hidden overflow-hidden bg-brand p-12 text-ink-inverse lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="pointer-events-none absolute -right-24 -top-24 size-[440px] rounded-full bg-black/10" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 size-[300px] rounded-full bg-white/10" />

        <Link href="/" className="relative flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-white text-body-lg font-bold text-brand">
            T
          </span>
          <span className="text-h3 font-bold">Techomfest</span>
        </Link>

        <div className="relative max-w-md">
          <h1 className="text-display font-bold leading-tight">{title}</h1>

          <ul className="mt-6 space-y-3">
            {benefits.map((item) => (
              <li key={item} className="flex items-center gap-3 text-body-lg">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft">
                  <Check className="size-3 text-brand" strokeWidth={3.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {steps && (
            <ol className="mt-8 space-y-5">
              {steps.map((step) => {
                const done = step.id < currentStep;
                const active = step.id === currentStep;
                return (
                  <li
                    key={step.id}
                    aria-current={active ? "step" : undefined}
                    className="flex items-center gap-4"
                  >
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full text-body-sm font-semibold",
                        done && "bg-surface text-brand",
                        active && "bg-white text-brand",
                        !done && !active && "bg-white/20 text-white",
                      )}
                    >
                      {done ? <Check className="size-4" strokeWidth={3} /> : step.id}
                    </span>
                    <span
                      className={cn(
                        "text-body-lg",
                        active ? "font-semibold" : "text-white/85",
                      )}
                    >
                      {step.label}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}

          <div className="mt-8 w-80 rounded-2xl bg-surface p-5 text-ink shadow-lg">
            <p className="text-body text-ink-muted">Total Pendapatan</p>
            <p className="mt-1 text-h2 font-bold">Rp 12.450.000</p>
            <p className="mt-1 text-body-sm text-success">
              +12,8% dibanding bulan lalu
            </p>
          </div>
        </div>

        <p className="relative text-body-sm text-white/70">© 2026 Techomfest</p>
      </aside>

      {/* Area kanan */}
      <section
        className={cn(
          "relative flex items-center justify-center bg-surface px-6 pb-12",
          showBackLink ? "pt-20" : "pt-12",
        )}
      >
        {showBackLink && (
          <BackLink
            href={backHref}
            className="absolute left-6 top-6 lg:left-10 lg:top-8"
          >
            {backLabel}
          </BackLink>
        )}

        {/* Logo mobile, karena panel biru disembunyikan */}
        <Link
          href="/"
          className={cn(
            "absolute top-6 flex items-center gap-2 lg:hidden",
            showBackLink ? "right-6" : "left-6",
          )}
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-body font-bold text-white">
            T
          </span>
          <span className="text-body-lg font-bold text-ink">Techomfest</span>
        </Link>

        {children}
      </section>
    </main>
  );
}