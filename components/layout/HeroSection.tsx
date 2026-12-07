import Button from "../ui/Button";
import Image from "next/image";
import Badge from "../ui/Badge";

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center gap-10 bg-gradient-to-b from-brand-soft via-[#F5EFF5] to-white px-6 pb-16 pt-10 md:flex-row md:justify-between md:gap-6 md:px-20 md:pb-20 md:pt-20">
      <div className="flex w-full flex-col items-start gap-6 md:w-[40%]">
        <Badge>Platform kasir &amp; analitik untuk UMKM</Badge>
        <h1 className="text-5xl font-bold tracking-tight text-ink">
          Kelola usaha lebih mudah, untung makin jelas.
        </h1>
        <p className="text-body-lg font-normal text-ink-muted">
          Hitung HPP, catat penjualan lewat kasir digital, dan pantau laporan
          usahamu dalam satu web. Dibantu AI Business Advisor yang membaca
          datamu.
        </p>
        <Button className="rounded-full">Mulai Gratis</Button>
        <p className="text-body font-medium text-ink-muted">
          Langsung dipakai dari browser, tanpa instalasi.
        </p>
      </div>
      <Image
        src="/dashboard-mockup.svg"
        alt="Dashboard usaha"
        loading="eager"
        width={960}
        height={833}
        className="h-auto w-full max-w-none md:-mr-10 md:w-[55%]"
      />
    </section>
  );
}