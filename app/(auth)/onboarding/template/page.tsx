"use client";

import { useRouter } from "next/navigation";
import { Box } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import AuthCard from "@/components/auth/AuthCard";
import Button from "@/components/ui/Button";
import { useOnboarding } from "@/components/onboarding/OnboardingProvider";
import { businessTemplates, onboardingBenefits, onboardingSteps } from "@/lib/constants/onboarding";
import { cn } from "@/lib/utils/cn";

export default function TemplatePage() {
  const router = useRouter();
  const { template, setTemplate } = useOnboarding();

  return (
    <AuthShell
      title="Siapkan tokomu."
      benefits={onboardingBenefits}
      steps={onboardingSteps}
      currentStep={1}
      showBackLink={true}
      backHref="/register"
      backLabel="Kembali"
    >
      <AuthCard size="lg">
        <p className="text-caption font-semibold uppercase text-brand">Langkah 1 dari 4</p>
        <h2 className="mt-1 text-h3 font-bold text-ink">Pilih template usaha</h2>
        <p className="mt-2 text-body text-ink-muted">
          Template mengisi kategori awal, satuan, dan komponen biaya. Bisa diubah nanti di
          Pengaturan Toko.
        </p>

        <div role="radiogroup" className="mt-6 space-y-3">
          {businessTemplates.map((t) => {
            const selected = t.id === template;
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setTemplate(t.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition",
                  selected
                    ? "border-2 border-brand bg-brand-soft"
                    : "border-line bg-surface hover:border-brand/40",
                )}
              >
                <Box className="mt-0.5 size-5 shrink-0 text-brand" />
                <span>
                  <span className="block text-body font-semibold text-ink">{t.name}</span>
                  <span className="block text-body-sm text-ink-muted">
                    {t.categories ? `Kategori: ${t.categories}` : "Dibuat sendiri oleh pemilik"}
                  </span>
                  <span className="block text-caption text-ink-muted">
                    {t.units ? `Satuan: ${t.units}` : "Satuan dan komponen biaya ditentukan pemilik"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <Button onClick={() => router.push("/onboarding/info-toko")}>Lanjut</Button>
        </div>
      </AuthCard>
    </AuthShell>
  );
}