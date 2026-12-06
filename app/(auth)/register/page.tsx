import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import AuthCard from "@/components/auth/AuthCard";
import RegisterForm from "./RegisterForm";

const benefits = [
  "Pilih template sesuai jenis usahamu",
  "Atur produk, harga, dan margin dengan mudah",
  "Tambah pegawai Admin atau Kasir kapan saja",
];

export default function RegisterPage() {
  return (
    <AuthShell
      title="Mulai kelola usahamu."
      benefits={benefits}
      showBackLink={false}
    >
      <AuthCard>
        <h2 className="text-h3 font-bold text-ink">Buat akun pemilik toko</h2>
        <p className="mt-1 text-body text-ink-muted">
          Daftar sebagai Super Admin untuk mulai mengelola usahamu.
        </p>

        <RegisterForm />

        <p className="mt-6 text-center text-body text-ink-muted">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            Masuk
          </Link>
        </p>
      </AuthCard>
    </AuthShell>
  );
}