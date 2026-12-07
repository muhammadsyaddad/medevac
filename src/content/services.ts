import type { IconName } from "@/components/ui/icons";

export type Service = {
  title: string;
  text: string;
  href: string;
  image: string;
  alt: string;
  icon: IconName;
};

export const services: readonly Service[] = [
  {
    title: "Ground Ambulance",
    text: "Ambulans ICU dan non-ICU untuk dalam dan luar kota, lengkap dengan alat ALS dan tenaga medis.",
    href: "/sewa-ambulance",
    icon: "ambulance",
    image: "/images/ground-ambulance.jpg",
    alt: "Ambulans melaju di jalan pada malam hari",
  },
  {
    title: "Air Ambulance",
    text: "Evakuasi cepat dengan pesawat berfasilitas ICU dan tim medis berpengalaman.",
    href: "/air-ambulance",
    icon: "plane",
    image: "/images/rescue-helicopter.jpg",
    alt: "Helikopter penyelamat merah-putih terbang di atas pegunungan",
  },
  {
    title: "Commercial Stretcher",
    text: "Pasien terbang berbaring di pesawat komersial, dengan tenaga medis dan oksigen.",
    href: "/commercial-stretcher",
    icon: "stretcher",
    image: "/images/ambulance-stretcher.jpg",
    alt: "Tandu dengan bantal dan selimut di dalam ambulans",
  },
  {
    title: "Medical Escort",
    text: "Pendampingan untuk pasien yang bisa duduk. Kelas bisnis disarankan, kelas ekonomi juga bisa.",
    href: "/medical-escort",
    icon: "escort",
    image: "/images/medical-escort.jpg",
    alt: "Dua orang di taman, salah satunya duduk di kursi roda",
  },
];
