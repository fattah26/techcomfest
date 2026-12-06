import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import AuthCard from "@/components/auth/AuthCard";
import ResetPasswordForm from "./ResetPasswordForm";

const benefits = [
  "Hitung HPP dan harga jual otomatis",
  "Kasir digital untuk tim tokomu",
  "Laporan dan analitik dalam satu dashboard",
];

export default function ResetPasswordPage() {
  return (
    <AuthShell title="Amankan kembali akun usahamu." benefits={benefits}>
      <AuthCard>
        <h2 className="text-h3 font-bold text-ink">Buat password baru</h2>
        <p className="mt-1 text-body text-ink-muted">
          Masukkan password baru untuk melanjutkan ke dashboard.
        </p>

        <ResetPasswordForm />

        <p className="mt-6 text-center text-body text-ink-muted">
          Kembali ke halaman{" "}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Masuk
          </Link>
        </p>
      </AuthCard>
    </AuthShell>
  );
}