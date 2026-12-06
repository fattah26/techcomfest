"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useFormik } from "formik";
import { CheckCircle2 } from "lucide-react";
import { Info } from "lucide-react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";
import FormAlert from "@/components/ui/FormAlert";
import { fieldProps } from "@/lib/formik";
import { loginSchema } from "@/lib/validation";
import { loginAction } from "@/app/(auth)/actions";

type LoginFormValues = {
  identifier: string;
  password: string;
};

export default function LoginForm() {
  const [formError, setFormError] = useState<string>();
  const router = useRouter();
  const searchParams = useSearchParams();

  const isResetSuccess = searchParams.get("reset") === "success";

  const formik = useFormik<LoginFormValues>({
    initialValues: { identifier: "", password: "" },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setFormError(undefined);
      try {
        const result = await loginAction(values);

        if (result?.error) {
          setFormError(result.error);
          return;
        }

        router.push("/dashboard");
        router.refresh();
      } catch {
        setFormError("Email/username atau password salah.");
      }
    },
  });

  return (
   <form onSubmit={formik.handleSubmit} noValidate className="mt-6 space-y-5">
    {isResetSuccess && !formError && (
        <div className="flex items-start gap-3 rounded-xl bg-brand-soft p-4 text-body-sm text-brand">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <p>
            Password berhasil diperbarui. Silakan masuk menggunakan password barumu.
          </p>
        </div>
    )}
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