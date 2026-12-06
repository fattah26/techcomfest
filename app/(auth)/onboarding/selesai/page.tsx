"use client";

import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import AuthCard from "@/components/auth/AuthCard";
import Button from "@/components/ui/Button";
import { useOnboarding } from "@/components/onboarding/OnboardingProvider";
import { businessTemplates, onboardingBenefits, onboardingSteps } from "@/lib/constants/onboarding";

export default function SelesaiPage() {
  const router = useRouter();
  const { template, shop } = useOnboarding();
  const templateName = businessTemplates.find((t) => t.id === template)?.name;

  return (
    <AuthShell
      title="Siapkan tokomu."
      benefits={onboardingBenefits}
      steps={onboardingSteps}
      currentStep={4}
      showBackLink={false}
    >
      <AuthCard size="lg" className="text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-green-50">
          <Check className="size-6 text-success" strokeWidth={2.5} />
        </span>

        <h2 className="mt-5 text-h3 font-bold text-ink">
          Selamat, {shop.name || "tokomu"} siap dipakai!
        </h2>
        <p className="mx-auto mt-2 max-w-md text-body text-ink-muted">
          Template {templateName} sudah aktif. Kamu bisa tambah pegawai Admin atau Kasir kapan saja.
        </p>

        <Button className="mt-6" onClick={() => router.push("/dashboard")}>
          Masuk ke Dashboard
        </Button>
      </AuthCard>
    </AuthShell>
  );
}