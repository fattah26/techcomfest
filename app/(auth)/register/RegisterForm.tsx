"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";
import FormAlert from "@/components/ui/FormAlert";
import { fieldProps } from "@/lib/formik";
import { registerSchema } from "@/lib/validation";
import { registerAction } from "@/app/(auth)/actions";

type RegisterFormValues = {
  name: string;
  email: string;
  phone: string;
  password: string;
  acceptTerms: boolean;
};

export default function RegisterForm() {
  const [formError, setFormError] = useState<string>();
  const [verificationSent, setVerificationSent] = useState(false);

  const router = useRouter();

  const formik = useFormik<RegisterFormValues>({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      acceptTerms: false,
    },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      setFormError(undefined);
      setVerificationSent(false);
      try {
        const result = await registerAction(values);

        if (result?.error) {
          setFormError(result.error);
          return;
        }

        if (result?.needsEmailVerification) {
          setVerificationSent(true);
          return;
        }

        router.push("/onboarding/template");
        router.refresh();
      } catch {
        setFormError("Pendaftaran gagal. Coba lagi beberapa saat.");
      }
    },
  });

  const termsError = formik.touched.acceptTerms && formik.errors.acceptTerms;

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="mt-6 space-y-5">
      <Field
        label="Nama Pemilik"
        autoComplete="name"
        placeholder="Masukkan nama lengkap"
        {...fieldProps(formik, "name")}
      />

      <Field
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="contoh@email.com"
        {...fieldProps(formik, "email")}
      />

      <Field
        label="No. Telepon"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="08xxxxxxxxxx"
        {...fieldProps(formik, "phone")}
      />

      <PasswordField
        label="Password"
        autoComplete="new-password"
        placeholder="Buat password"
        {...fieldProps(formik, "password")}
      />

      <div>
        <label className="flex cursor-pointer items-center gap-3 text-body-sm text-ink-muted">
          <input
            type="checkbox"
            name="acceptTerms"
            checked={formik.values.acceptTerms}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            aria-invalid={!!termsError}
            className="size-5 shrink-0 cursor-pointer rounded border-line accent-brand"
          />
          <span>
            Saya menyetujui{" "}
            <Link
              href="/terms"
              target="_blank"
              className="font-semibold text-brand hover:underline"
            >
              Syarat dan Ketentuan
            </Link>
          </span>
        </label>
        {termsError && (
          <p className="mt-1.5 text-body-sm text-danger">
            {formik.errors.acceptTerms}
          </p>
        )}
      </div>

      {verificationSent && (
        <div className="rounded-xl bg-brand-soft p-4 text-body-sm text-brand">
          Tautan verifikasi telah dikirim ke <strong>{formik.values.email}</strong>. Silakan cek inbox atau folder spam emailmu untuk melanjutkan.
        </div>
      )}

      <FormAlert message={formError} />

      <Button
        type="submit"
        size="lg"
        loading={formik.isSubmitting}
        className="w-full"
      >
        Daftar
      </Button>

      <p className="text-center text-caption text-ink-muted">
        Kami akan mengirim tautan verifikasi ke emailmu setelah mendaftar.
      </p>
    </form>
  );
}