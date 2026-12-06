import Image from "next/image";
import { ChevronDown, Minus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Apakah bisa dicoba gratis?",
    answer: "Bisa. Klik Mulai Gratis untuk mendaftar sebagai pemilik toko.",
  },
  {
    question: "Apakah cocok untuk usaha jasa atau fashion?",
    answer:
      "Cocok. Tersedia template Kuliner & Minuman, Jahit & Fashion, Jasa Kreatif, Toko Ritel, atau mulai dari kosong.",
  },
  {
    question: "Bagaimana cara kerja Kalkulator HPP?",
    answer:
      "Masukkan komponen biaya dan jumlah hasil. Sistem menghitung HPP, harga jual yang disarankan sesuai target margin, dan estimasi untung per item.",
  },
  {
    question: "Apakah pegawai bisa memilih role sendiri?",
    answer:
      "Tidak. Role Admin atau Kasir ditetapkan pemilik, dan setelah login pengguna diarahkan otomatis sesuai role.",
  },
];

export default function FaqSection({ id }: { id?: string }) {
  return (
    <section
      id={id}
      className="flex flex-col gap-10 py-16 lg:flex-row lg:gap-16 lg:py-24"
    >
      {/* Left Section */}
      <div className="flex w-full flex-col gap-5 lg:w-1/3 lg:shrink-0">
        <h2 className="text-h1 font-bold text-ink">
          Pertanyaan yang sering diajukan
        </h2>

        <p className="text-body-lg text-ink-muted">
          Masih ragu untuk mulai? Jawaban singkat di samping membantu kamu
          mengenal Techomfest lebih dulu.
        </p>

        <Image
          src="/FAQ Illustration.svg"
          alt="Ilustrasi dashboard usaha"
          width={640}
          height={500}
          priority
          className="h-auto w-full object-contain"
        />
      </div>

      {/* Right Section */}
      <div className="w-full flex-1">
        <Accordion defaultValue={["faq-0"]} className="flex flex-col gap-3">
          {faqItems.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`faq-${index}`}
              className="
                rounded-2xl border border-line px-5 py-1
                transition-colors duration-300 ease-in-out
                data-[open]:border-[#D6E7FC]
                data-[open]:bg-[#EEF6FF]
                hover:border-[#D6E7FC]
              "
            >
              <AccordionTrigger
                className="
                  group flex w-full items-center justify-between
                  py-4 text-left text-body-lg font-semibold text-ink
                  hover:no-underline
                  [&>svg]:hidden
                "
              >
                <span>{item.question}</span>

                {/* Animated Icon */}
                <span className="relative ml-4 flex h-5 w-5 shrink-0 items-center justify-center">
                  <ChevronDown
                    className="
                      absolute h-5 w-5
                      transition-all duration-300 ease-in-out
                      group-aria-expanded:rotate-180
                      group-aria-expanded:scale-75
                      group-aria-expanded:opacity-0
                    "
                  />

                  <Minus
                    className="
                      absolute h-5 w-5
                      scale-75 rotate-[-90deg] opacity-0
                      transition-all duration-300 ease-in-out
                      group-aria-expanded:scale-100
                      group-aria-expanded:rotate-0
                      group-aria-expanded:opacity-100
                    "
                  />
                </span>
              </AccordionTrigger>

              <AccordionContent
                className="
 h-(--accordion-panel-height)
    overflow-hidden
    text-body text-ink-muted
    transition-[height]
    duration-300
    ease-in-out
    data-starting-style:h-0
    data-ending-style:h-0
  "
              >
                <div className="pb-4">{item.answer}</div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
