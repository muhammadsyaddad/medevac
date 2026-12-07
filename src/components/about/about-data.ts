// MOCK: nilai, tonggak sejarah, dan tim di file ini adalah data contoh.
// Ganti dengan data asli sebelum situs terbit.
import type { FeatureCard } from "@/components/site/feature-cards";

export const values: readonly FeatureCard[] = [
  {
    title: "Keselamatan Pasien Nomor Satu",
    text: "Setiap rute, pesawat, dan tim medis dipilih berdasarkan kondisi klinis pasien.",
    icon: "shield",
  },
  {
    title: "Cepat Tanpa Terburu-buru",
    text: "Koordinator medis merespons dalam hitungan menit, dengan rencana yang tetap teliti.",
    icon: "clock",
  },
  {
    title: "Transparan Sejak Awal",
    text: "Perkiraan biaya, jadwal, dan risiko dijelaskan terbuka kepada keluarga.",
    icon: "doc",
  },
  {
    title: "Peduli Seperti Keluarga",
    text: "Kami mendampingi pasien dan keluarga dari tempat tidur asal sampai rumah sakit tujuan.",
    icon: "heart",
  },
];

export type Milestone = { year: string; title: string; text: string };

export const milestones: readonly Milestone[] = [
  {
    year: "2014",
    title: "Berdiri di Jakarta",
    text: "Memulai layanan ambulans darat dan medical escort untuk rujukan antarkota.",
  },
  {
    year: "2016",
    title: "Penerbangan Air Ambulance Pertama",
    text: "Bermitra dengan operator jet untuk evakuasi pasien ICU rute domestik.",
  },
  {
    year: "2018",
    title: "Rujukan ke Singapura & Malaysia",
    text: "Membangun jaringan rumah sakit rekanan dan International Patient Centre.",
  },
  {
    year: "2020",
    title: "Pusat Koordinasi 24/7",
    text: "Membuka hotline medis yang dijawab dokter dan perawat sepanjang waktu.",
  },
  {
    year: "2023",
    title: "2.000 Pasien Dievakuasi",
    text: "Melayani keluarga, perusahaan, dan asuransi dari Sabang sampai Merauke.",
  },
];

export type TeamMember = { name: string; role: string; initials: string };

export const team: readonly TeamMember[] = [
  { name: "dr. Adrian Saputra, Sp.An", role: "Direktur Medis", initials: "AS" },
  { name: "Ns. Maya Lestari", role: "Kepala Perawat Penerbangan", initials: "ML" },
  { name: "Bayu Hartono", role: "Manajer Operasional", initials: "BH" },
  { name: "Clara Wijaya", role: "Koordinator Pasien Internasional", initials: "CW" },
];
