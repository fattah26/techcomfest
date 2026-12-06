export const onboardingSteps = [
  { id: 1, label: "Template usaha" },
  { id: 2, label: "Info toko" },
  { id: 3, label: "Produk awal" },
  { id: 4, label: "Selesai" },
] as const;

export const onboardingBenefits = [
  "Pilih template sesuai jenis usahamu",
  "Atur produk, harga, dan margin dengan mudah",
  "Tambah pegawai Admin atau Kasir kapan saja",
] as const;

export const businessTemplates = [
  { id: "kuliner", name: "Kuliner & Minuman", categories: "minuman, makanan, pastry", units: "gram, ml, porsi" },
  { id: "fashion", name: "Jahit & Fashion", categories: "jahit custom, permak, ready stock", units: "meter, potong" },
  { id: "kreatif", name: "Jasa Kreatif", categories: "desain, foto, video", units: "jam, proyek" },
  { id: "ritel", name: "Toko Ritel", categories: "produk dagangan", units: "pcs, unit" },
  { id: "kosong", name: "Mulai dari Kosong", categories: null, units: null },
] as const;

export type TemplateId = (typeof businessTemplates)[number]["id"];