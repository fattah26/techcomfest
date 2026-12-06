import { Suspense } from "react";
import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import AuthCard from "@/components/auth/AuthCard";
import LoginForm from "./LoginForm";

const benefits = [
  "Hitung HPP dan harga jual otomatis",
  "Kasir digital untuk tim tokomu",
  "Laporan dan analitik dalam satu dashboard",
];

export default function LoginPage() {
  return (
    <AuthShell title="Lanjutkan mengelola usahamu." benefits={benefits}>
      <AuthCard>
        <h2 className="text-h3 font-bold text-ink">Masuk ke akun</h2>
        <p className="mt-1 text-body text-ink-muted">
          Gunakan email atau username yang terdaftar.
        </p>

        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>

        <p className="mt-6 text-center text-body text-ink-muted">
          Belum punya akun?{" "}
          <Link href="/register" className="font-semibold text-brand hover:underline">
            Daftar gratis
          </Link>
        </p>
      </AuthCard>
    </AuthShell>
  );
}