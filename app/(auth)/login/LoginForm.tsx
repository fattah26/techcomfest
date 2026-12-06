"use client";

import { useState } from "react";
import Link from "next/link";
import { useFormik } from "formik";
import { Info } from "lucide-react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";
import FormAlert from "@/components/ui/FormAlert";
import { fieldProps } from "@/lib/formik";
import { loginSchema } from "@/lib/validation";
import type { LoginFormValues } from "@/types/auth";

export default function LoginForm() {
  const [formError, setFormError] = useState<string>();

  const formik = useFormik<LoginFormValues>({
    initialValues: { identifier: "", password: "" },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setFormError(undefined);
      try {
        // TODO: panggil login di sini, lalu router.push("/dashboard")
        console.log(values);
      } catch {
        setFormError("Email/username atau password salah.");
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="mt-6 space-y-5">
      <Field
        label="Email atau Username"
        autoComplete="username"
        placeholder="contoh@email.com atau username"
        {...fieldProps(formik, "identifier")}
      />

      <div>
        <PasswordField
          label="Password"
          autoComplete="current-password"
          placeholder="Masukkan password"
          {...fieldProps(formik, "password")}
        />
        <div className="mt-2 text-right">
          <Link
            href="/forgot-password"
            className="text-body-sm font-semibold text-brand hover:underline"
          >
            Lupa password?
          </Link>
        </div>
      </div>

      <FormAlert message={formError} />

      <Button type="submit" size="lg" loading={formik.isSubmitting} className="w-full">
        Masuk
      </Button>

      <div className="flex items-start gap-3 rounded-xl bg-brand-soft p-4 text-body-sm text-brand">
        <Info className="mt-0.5 size-4 shrink-0" />
        <p>Kamu akan diarahkan otomatis ke dashboard sesuai role akunmu.</p>
      </div>
    </form>
  );
}