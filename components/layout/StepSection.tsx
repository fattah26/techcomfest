
const businessTypes = [
  "Kuliner",
  "Fashion",
  "Retail",
  "Jasa",
  "Reseller",
  "Online Shop",
];

export default function StepSection() {
  return (
    <section className="bg-white -mt-10 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* <p className="mb-9 text-center text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
          Solusi untuk berbagai jenis usaha
        </p> */}

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:justify-between md:gap-6">
          {businessTypes.map((type) => (
            <span
              key={type}
             className="cursor-pointer text-lg font-bold tracking-tight text-gray-300 transition-colors duration-300 hover:text-brand md:text-4xl"
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
