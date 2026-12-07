// MOCK: semua kontak di bawah adalah data contoh. Ganti dengan data asli sebelum terbit. Lihat CEK.md.
export const site = {
  name: "First Care Medevac",
  description:
    "Evakuasi medis udara 24 jam untuk pasien di dalam dan luar negeri, lengkap dengan dokter dan peralatan ICU.",
  foundedYear: "2014",
  whatsappUrl: "https://wa.me/6281112345678",
  hotline: "+62 811-1234-5678",
  email: "halo@firstcaremedevac.co.id",
  address: "Jl. Jend. Sudirman Kav. 52, Jakarta Selatan 12190",
  phone: "(021) 555-0101",
  instagram: "@firstcaremedevac",
  ctaLabel: "Chat dengan Kami",
} as const;

export const chatHref: string = site.whatsappUrl || "/contact";

export const isPlaceholder = (value: string) => value.startsWith("[");

export type NavItem = {
  label: string;
  href: string;
  children?: readonly { label: string; href: string }[];
};

export const nav: readonly NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Layanan",
    href: "/services",
    children: [
      { label: "Ground Ambulance", href: "/sewa-ambulance" },
      { label: "Air Ambulance", href: "/air-ambulance" },
      { label: "Commercial Stretcher", href: "/commercial-stretcher" },
      { label: "Medical Escort", href: "/medical-escort" },
    ],
  },
  {
    label: "Tentang Kami",
    href: "/about",
    children: [
      { label: "Rumah Sakit Rekanan Singapura", href: "/hospital-singapura" },
      { label: "Rumah Sakit Rekanan Malaysia", href: "/hospital-malaysia" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontak", href: "/contact" },
];
