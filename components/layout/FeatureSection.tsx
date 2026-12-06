import {
  Calculator,
  Package,
  ShoppingCart,
  BarChart3,
  HeartPulse,
  Users,
  Wallet,
  Settings,
} from "lucide-react";

// console.log({
//   Calculator, Package, ShoppingCart,
//   HeartPulse, Users, Wallet, Settings,
// });

const featureItems = [
  {
    label: "Kalkulator HPP",
    description:
      "Hitung HPP dari komponen biaya, lalu dapatkan harga jual yang disarankan sesuai target margin.",
    icon: Calculator,
  },
  {
    label: "Produk & Layanan",
    description:
      "Kelola katalog produk atau jasa: kategori, satuan, harga jual, komponen biaya, dan stok.",
    icon: Package,
  },
  {
    label: "Kasir / POS",
    description:
      "Catat transaksi penjualan dengan praktis, cepat, dan terorganisir dalam satu sistem.",
    icon: ShoppingCart,
  },
  {
    label: "Dashboard & Analitik",
    description:
      "Pantau penjualan, keuntungan, dan performa usaha melalui data yang mudah dipahami.",
    icon: BarChart3,
  },
  {
    label: "Kesehatan Usaha",
    description:
      "Kenali kondisi usaha melalui ringkasan keuangan dan indikator performa bisnis.",
    icon: HeartPulse,
  },
  {
    label: "Manajemen Pengguna",
    description:
      "Atur akses pengguna dan kelola peran karyawan agar operasional lebih terkontrol.",
    icon: Users,
  },
  {
    label: "Keuangan",
    description:
      "Catat pemasukan dan pengeluaran untuk membantu mengelola keuangan usaha.",
    icon: Wallet,
  },
  {
    label: "Pengaturan Usaha",
    description:
      "Sesuaikan informasi usaha, pengaturan operasional, dan kebutuhan tokomu.",
    icon: Settings,
  },
];

export default function FeatureSection({
  id,
  className,
}: {
  id?: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={["scroll-mt-24 w-full py-20", className]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Heading */}
      <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center">
        <h1 className="text-h1 font-bold">
          Semua kebutuhan usahamu, dalam satu tempat
        </h1>

        <p className="mt-4 text-normal text-ink-muted">
          Dari menghitung harga pokok sampai membaca laporan, semuanya terhubung
          dan mudah dipakai.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {featureItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-3xl border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg hover:shadow-brand-soft"
            >
              {/* Icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF5FF] text-brand">
                <Icon size={26} strokeWidth={1.8} />
              </div>

              {/* Content */}
              <h3 className="text-h3 font-semibold">{item.label}</h3>

              <p className="mt-3 text-normal leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
