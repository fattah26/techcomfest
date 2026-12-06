"use client";

import { useState } from "react";
import { useFormik } from "formik";
import { CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Field from "@/components/ui/Field";
import FormAlert from "@/components/ui/FormAlert";
import { fieldProps } from "@/lib/formik";
import { forgotPasswordSchema } from "@/lib/validation";
import { forgotPasswordAction } from "@/app/(auth)/actions";

type ForgotPasswordValues = {
  email: string;
};

export default function ForgotPasswordForm() {
  const [formError, setFormError] = useState<string>();
  const [emailSent, setEmailSent] = useState(false);

  const formik = useFormik<ForgotPasswordValues>({
    initialValues: { email: "" },
    validationSchema: forgotPasswordSchema,
    onSubmit: async (values) => {
      setFormError(undefined);
      setEmailSent(false);
      try {
        const result = await forgotPasswordAction(values);

        if (result?.error) {
          setFormError(result.error);
          return;
        }

        setEmailSent(true);
      } catch {
        setFormError("Gagal mengirim tautan reset password. Coba lagi.");
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} noValidate className="mt-6 space-y-5">
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="contoh@email.com"
        {...fieldProps(formik, "email")}
      />

      {emailSent && (
        <div className="flex items-start gap-3 rounded-xl bg-brand-soft p-4 text-body-sm text-brand">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <p>
            Tautan pemulihan password telah dikirim ke{" "}
            <strong>{formik.values.email}</strong>. Silakan periksa inbox atau folder spam emailmu.
          </p>
        </div>
      )}

      <FormAlert message={formError} />

      <Button
        type="submit"
        size="lg"
        loading={formik.isSubmitting}
        className="w-full"
      >
        Kirim Tautan Reset
      </Button>
    </form>
  );
}