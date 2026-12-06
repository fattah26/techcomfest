"use client";

import { useState } from "react";
import Link from "next/link";
import { useFormik } from "formik";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";
import FormAlert from "@/components/ui/FormAlert";
import { fieldProps } from "@/lib/formik";
import { registerSchema } from "@/lib/validation";
import { useRouter } from "next/navigation";
// import type { RegisterFormValues } from "@/types/auth";


type RegisterFormValues = {
  name: string;
  email: string;
  phone: string;
  password: string;
  acceptTerms: boolean;
};

export default function RegisterForm() {
  const [formError, setFormError] = useState<string>();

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
      try {
        // TODO: panggil register di sini, lalu router.push("/onboarding/template")
        // di onSubmit setelah register berhasil:
        router.push("/onboarding/template");
        console.log(values);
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
