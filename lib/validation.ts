import * as Yup from "yup";

export const loginSchema = Yup.object({
  identifier: Yup.string()
    .trim()
    .min(3, "Email atau username minimal 3 karakter")
    .required("Email atau username wajib diisi"),
  password: Yup.string()
    .min(8, "Password minimal 8 karakter")
    .required("Password wajib diisi"),
});

export const registerSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, "Nama minimal 3 karakter")
    .required("Nama wajib diisi"),
  email: Yup.string()
    .trim()
    .email("Format email tidak valid")
    .required("Email wajib diisi"),
  phone: Yup.string()
    .matches(/^(\+62|62|0)8[1-9][0-9]{6,11}$/, "Nomor telepon tidak valid")
    .required("No. telepon wajib diisi"),
  password: Yup.string()
    .min(8, "Password minimal 8 karakter")
    .matches(/[A-Za-z]/, "Password harus mengandung huruf")
    .matches(/\d/, "Password harus mengandung angka")
    .required("Password wajib diisi"),
  acceptTerms: Yup.boolean().oneOf(
    [true],
    "Kamu harus menyetujui Syarat dan Ketentuan",
  ),
});

export const shopInfoSchema = Yup.object({
  name: Yup.string().trim().min(2, "Nama usaha minimal 2 karakter").required("Nama usaha wajib diisi"),
  description: Yup.string().trim().max(120, "Deskripsi maksimal 120 karakter").required("Deskripsi wajib diisi"),
  address: Yup.string().trim(),
  phone: Yup.string()
    .trim()
    .matches(/^(\+62|62|0)8[1-9][0-9]{6,11}$/, { message: "Nomor telepon tidak valid", excludeEmptyString: true }),
  margin: Yup.number()
    .typeError("Margin harus berupa angka")
    .min(0, "Margin minimal 0%")
    .max(100, "Margin maksimal 100%")
    .required("Target margin wajib diisi"),
});

export const firstProductSchema = Yup.object({
  name: Yup.string().trim().required("Nama produk wajib diisi"),
  unit: Yup.string().trim().required("Satuan wajib diisi"),
  price: Yup.number()
    .typeError("Harga harus berupa angka")
    .positive("Harga harus lebih dari 0")
    .required("Harga jual wajib diisi"),
});

export const forgotPasswordSchema = Yup.object({
  email: Yup.string()
    .email("Format email tidak valid")
    .required("Email wajib diisi"),
});

export const resetPasswordSchema = Yup.object({
  password: Yup.string()
    .min(6, "Password minimal 6 karakter")
    .required("Password baru wajib diisi"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Konfirmasi password tidak cocok")
    .required("Konfirmasi password wajib diisi"),
});