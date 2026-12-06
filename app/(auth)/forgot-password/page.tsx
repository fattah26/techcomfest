import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import AuthCard from "@/components/auth/AuthCard";
import ForgotPasswordForm from "./ForgotPasswordForm";

const benefits = [
  "Hitung HPP dan harga jual otomatis",
  "Kasir digital untuk tim tokomu",
  "Laporan dan analitik dalam satu dashboard",
];

export default function ForgotPasswordPage() {
  return (
    <AuthShell title="Pulihkan akses ke akun usahamu." benefits={benefits}>
      <AuthCard>
        <h2 className="text-h3 font-bold text-ink">Lupa password</h2>
        <p className="mt-1 text-body text-ink-muted">
          Masukkan email yang terdaftar untuk menerima tautan reset password.
        </p>

        <ForgotPasswordForm />

        <p className="mt-6 text-center text-body text-ink-muted">
          Ingat passwordmu?{" "}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Masuk di sini
          </Link>
        </p>
      </AuthCard>
    </AuthShell>
  );
}