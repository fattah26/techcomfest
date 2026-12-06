"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import Button from "@/components/ui/Button";
import PasswordField from "@/components/ui/PasswordField";
import FormAlert from "@/components/ui/FormAlert";
import { fieldProps } from "@/lib/formik";
import { resetPasswordSchema } from "@/lib/validation";
import { resetPasswordAction } from "@/app/(auth)/actions";

type ResetPasswordValues = {
  password: string;
  confirmPassword: string;
};

export default function ResetPasswordForm() {
  const [formError, setFormError] = useState<string>();
  const router = useRouter();

  const formik = useFormik<ResetPasswordValues>({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: resetPasswordSchema,
    onSubmit: async (values) => {
      setFormError(undefined);
      try {
        const result = await resetPasswordAction({
          password: values.password,
        });

        if (result?.error) {
          setFormError(result.error);
          return;
        }

      router.push("/login?reset=success");
      router.refresh();
      } catch {
        setFormError("Gagal memperbarui password. Silakan coba lagi.");
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="mt-6 space-y-5">
      <PasswordField
        label="Password Baru"
        autoComplete="new-password"
        placeholder="Minimal 6 karakter"
        {...fieldProps(formik, "password")}
      />

      <PasswordField
        label="Konfirmasi Password Baru"
        autoComplete="new-password"
        placeholder="Ulangi password baru"
        {...fieldProps(formik, "confirmPassword")}
      />

      <FormAlert message={formError} />

      <Button
        type="submit"
        size="lg"
        loading={formik.isSubmitting}
        className="w-full"
      >
        Simpan Password Baru
      </Button>
    </form>
  );
}