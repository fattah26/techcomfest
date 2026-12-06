import Button from "../ui/Button";
import Image from "next/image";
import Badge from "../ui/Badge";

export default function HeroSection() {
  return (
    <section className="flex h-auto justify-between bg-linear-to-b from-[#E4ECFF] via-[#F1F5FF] to-[#FFFFFF] px-30 pb-10 pt-32.5">
      <div className="w-1/2 flex flex-col items-start gap-6 py-10">
        <Badge>Platform kasir & analitik untuk UMKM</Badge>
        <h1 className="text-5xl font-bold text-ink">
          Kelola usaha lebih mudah, untung makin jelas.
        </h1>
        <p className="text-body-lg text-ink-muted font-normal">
          Hitung HPP, catat penjualan lewat kasir digital, dan pantau laporan
          usahamu dalam satu web. Dibantu AI Business Advisor yang membaca
          datamu.
        </p>
        <Button className="rounded-full">Mulai Gratis</Button>
        <p className="text-[#64748B] font-medium text-body">
          #Langsung dipakai dari browser, tanpa instalasi.
        </p>
      </div>
      <Image
        src="/Dashboard_Mockup.svg"
        alt="Dashboard usaha"
        // className="border border-danger -pl-20"
        loading="eager"
        width={640}
        height={500}
      />
    </section>
  );
}
