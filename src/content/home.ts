// MOCK: angka, mitra, testimoni, dan lokasi di file ini adalah data contoh.
// Ganti dengan data asli sebelum situs terbit. Lihat CEK.md.

export type Stat = { value: string; label: string };

export const stats: readonly Stat[] = [
  { value: "2.000+", label: "Pasien dievakuasi" },
  { value: "120+", label: "Tenaga medis" },
  { value: "15+", label: "Armada ambulans & udara" },
  { value: "4,9/5", label: "Ulasan keluarga pasien" },
];

/** Nama mitra fiktif untuk strip logo. */
export const partners: readonly { name: string; icon: "cross" | "shield" | "wing" | "heart" | "globe" }[] = [
  { name: "Medilink Asia", icon: "cross" },
  { name: "Nusantara Assist", icon: "shield" },
  { name: "SkyCare", icon: "wing" },
  { name: "Harapan Health", icon: "heart" },
  { name: "Pacific Insure", icon: "globe" },
  { name: "Lintas Medika", icon: "cross" },
  { name: "AeroMed Group", icon: "wing" },
  { name: "Sehat Global", icon: "heart" },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const testimonials: readonly Testimonial[] = [
  {
    quote:
      "Ayah saya harus dirujuk ke Singapura malam itu juga. Tim mengurus rumah sakit, pesawat, sampai ambulans di bandara. Kami cukup fokus menemani beliau.",
    name: "Rina Wulandari",
    role: "Keluarga pasien, Balikpapan",
    initials: "RW",
  },
  {
    quote:
      "Komunikasinya jelas sejak konsultasi pertama. Perkiraan biaya transparan, dan dokter pendamping sangat sigap selama penerbangan.",
    name: "Dimas Pratama",
    role: "HR Manager, perusahaan tambang",
    initials: "DP",
  },
  {
    quote:
      "Ibu saya pulang dari Penang dengan commercial stretcher. Semua dokumen maskapai diurus tim, prosesnya jauh lebih mudah dari yang kami bayangkan.",
    name: "Stefanus Halim",
    role: "Keluarga pasien, Medan",
    initials: "SH",
  },
  {
    quote:
      "Respons hotline cepat, kurang dari 15 menit sudah ada koordinator medis yang menelepon balik. Sangat membantu dalam situasi panik.",
    name: "Ayu Kartika",
    role: "Keluarga pasien, Denpasar",
    initials: "AK",
  },
];

/** Kota layanan dalam koordinat geografis (derajat). `hub` = pusat koordinasi. */
export const locations: readonly { name: string; lat: number; lng: number; hub?: boolean }[] = [
  { name: "Bangkok", lat: 13.75, lng: 100.5 },
  { name: "Kuala Lumpur", lat: 3.14, lng: 101.69 },
  { name: "Singapura", lat: 1.35, lng: 103.82 },
  { name: "Jakarta", lat: -6.2, lng: 106.85, hub: true },
  { name: "Bali", lat: -8.65, lng: 115.22 },
  { name: "Manila", lat: 14.6, lng: 120.98 },
  { name: "Tokyo", lat: 35.68, lng: 139.69 },
  { name: "Darwin", lat: -12.46, lng: 130.84 },
];

export const presence = { value: "12 negara", lead: "Kami hadir di lebih dari" } as const;
