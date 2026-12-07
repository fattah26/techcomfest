"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import AuthShell from "@/components/auth/AuthShell";
import AuthCard from "@/components/auth/AuthCard";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import { useOnboarding } from "@/components/onboarding/OnboardingProvider";
import { businessTemplates, onboardingBenefits, onboardingSteps } from "@/lib/constants/onboarding";
import { fieldProps } from "@/lib/formik";
import { shopInfoSchema } from "@/lib/validation";

type Values = { name: string; description: string; address: string; phone: string; margin: string };

export default function InfoTokoPage() {
  const router = useRouter();
  const { template, shop, setShop } = useOnboarding();
  const templateName = businessTemplates.find((t) => t.id === template)?.name;

  const fileRef = useRef<HTMLInputElement>(null);
  const [logo, setLogo] = useState<File | null>(shop.logo ?? null);
  const [logoError, setLogoError] = useState<string>();

  const formik = useFormik<Values>({
    initialValues: {
      name: shop.name,
      description: shop.description,
      address: shop.address,
      phone: shop.phone,
      margin: shop.margin,
    },
    validationSchema: shopInfoSchema,
    onSubmit: (values) => {
      setShop({ ...values, logo });
      router.push("/onboarding/produk-awal");
    },
  });

  function onPickLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) return setLogoError("Logo harus PNG atau JPG.");
    if (file.size > 2 * 1024 * 1024) return setLogoError("Ukuran logo maksimal 2 MB.");
    setLogoError(undefined);
    setLogo(file);
  }

  return (
    <AuthShell
      title="Siapkan tokomu."
      benefits={onboardingBenefits}
      steps={onboardingSteps}
      currentStep={2}
      showBackLink={true}
      backHref="/onboarding/template"
      backLabel="Kembali"
    >
      <AuthCard size="lg">
        <p className="text-caption font-semibold uppercase text-brand">Langkah 2 dari 4</p>
        <h2 className="mt-1 text-h3 font-bold text-ink">Informasi toko</h2>
        <p className="mt-2 text-body text-ink-muted">Template terpilih: {templateName}</p>

        <form onSubmit={formik.handleSubmit} noValidate className="mt-6 space-y-5">
          <Field label="Nama usaha" placeholder="Contoh: Kopi Ko" {...fieldProps(formik, "name")} />

          <div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-brand/50 text-caption text-ink-muted"
              >
                {logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={URL.createObjectURL(logo)} alt="Logo usaha" className="size-full object-cover" />
                ) : (
                  "Logo"
                )}
              </button>
              <p className="text-body-sm text-ink-muted">
                Unggah logo usaha (opsional). PNG atau JPG, maks. 2 MB.
              </p>
              <input
                ref={fileRef}
                type="file"
                accept="image/png,image/jpeg"
                className="hidden"
                onChange={onPickLogo}
              />
            </div>
            {logoError && <p className="mt-1.5 text-body-sm text-danger">{logoError}</p>}
          </div>

          <Field
            label="Deskripsi singkat"
            placeholder="Contoh: Kedai kopi susu untuk anak kampus"
            {...fieldProps(formik, "description")}
          />
          <Field
            label="Alamat (opsional)"
            autoComplete="street-address"
            placeholder="Alamat usaha"
            {...fieldProps(formik, "address")}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="No. telepon usaha (opsional)"
              type="tel"
              inputMode="tel"
              placeholder="08xxxxxxxxxx"
              {...fieldProps(formik, "phone")}
            />
            <Field
              label="Target margin (%)"
              type="number"
              inputMode="decimal"
              {...fieldProps(formik, "margin")}
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <Button type="button" variant="outline" onClick={() => router.push("/onboarding/template")}>
              Kembali
            </Button>
            <Button type="submit">Lanjut</Button>
          </div>
        </form>
      </AuthCard>
    </AuthShell>
  );
}