"use client";

import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import AuthShell from "@/components/auth/AuthShell";
import AuthCard from "@/components/auth/AuthCard";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { useOnboarding } from "@/components/onboarding/OnboardingProvider";
import {
  onboardingBenefits,
  onboardingSteps,
} from "@/lib/constants/onboarding";
import { fieldProps } from "@/lib/formik";
import { firstProductSchema } from "@/lib/validation";

type Values = { name: string; unit: string; price: string };

export default function ProdukAwalPage() {
  const router = useRouter();
  const { product, setProduct } = useOnboarding();

  const formik = useFormik<Values>({
    initialValues: product ?? { name: "", unit: "", price: "" },
    validationSchema: firstProductSchema,
    onSubmit: (values) => {
      setProduct(values);
      router.push("/onboarding/selesai");
    },
  });

  function skip() {
    setProduct(null);
    router.push("/onboarding/selesai");
  }

  return (
    <AuthShell
      title="Siapkan tokomu."
      benefits={onboardingBenefits}
      steps={onboardingSteps}
      currentStep={3}
      showBackLink={true}
      backHref="/onboarding/info-toko"
      backLabel="Kembali"
    >
      <AuthCard size="lg">
        <p className="text-caption font-semibold uppercase text-brand">
          Langkah 3 dari 4
        </p>
        <h2 className="mt-1 text-h3 font-bold text-ink">
          Produk atau layanan pertama
        </h2>
        <p className="mt-2 text-body text-ink-muted">
          Tambahkan satu item sekarang, atau lewati dan isi lewat Kalkulator HPP
          nanti.
        </p>

        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="mt-6 space-y-5"
        >
          <Field
            label="Nama produk / layanan"
            placeholder="Contoh: Kopi Susu Gula Aren"
            {...fieldProps(formik, "name")}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Satuan"
              placeholder="Contoh: porsi"
              {...fieldProps(formik, "unit")}
            />
            <Field
              label="Harga jual (Rp)"
              inputMode="numeric"
              placeholder="18000"
              {...fieldProps(formik, "price")}
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/onboarding/info-toko")}
            >
              Kembali
            </Button>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={skip}>
                Lewati
              </Button>
              <Button type="submit">Simpan &amp; lanjut</Button>
            </div>
          </div>
        </form>
      </AuthCard>
    </AuthShell>
  );
}
