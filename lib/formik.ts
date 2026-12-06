import type { FormikProps } from "formik";

export function fieldProps<T extends object>(
  formik: FormikProps<T>,
  name: keyof T & string,
) {
  const meta = formik.getFieldMeta(name);
  return {
    name,
    value: formik.values[name] as unknown as string,
    onChange: formik.handleChange,
    onBlur: formik.handleBlur,
    error: meta.touched ? meta.error : undefined,
  };
}