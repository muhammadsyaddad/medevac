import { StatsRow } from "@/components/site/stats-row";
import type { Stat } from "@/content/home";

// MOCK: angka pencapaian adalah data contoh. Ganti dengan data asli sebelum terbit.
const achievements: readonly Stat[] = [
  { value: "10+", label: "Tahun pengalaman" },
  { value: "2.000+", label: "Evakuasi medis" },
  { value: "50+", label: "Perusahaan & institusi" },
  { value: "25+", label: "Dokter & tenaga medis" },
];

export function Achievements() {
  return <StatsRow items={achievements} />;
}
