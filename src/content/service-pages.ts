// MOCK: angka (`stats`), `leadTime` selain Commercial Stretcher, sebagian `equipment`,
// dan langkah `steps` di file ini adalah data contoh. Ganti dengan data asli sebelum situs terbit.
import type { Stat } from "./home";
import type { Service } from "./services";

export type ServiceStep = { title: string; text: string };

export type ServicePageContent = {
  href: Service["href"];
  /** Nama layanan, dipakai sebagai judul hero. */
  name: string;
  description: string;
  heroPosition?: string;
  hero: { image: string; alt: string };
  photo: { image: string; alt: string };
  /** Foto kecil di pojok blok "Tentang". */
  smallPhoto?: { image: string; alt: string };
  intro: readonly string[];
  stats: readonly Stat[];
  equipment: readonly string[];
  leadTime: { title: string; prefix: string; value: string; note: string };
  includes: readonly string[];
  steps: readonly ServiceStep[];
};

export const contactCta = {
  title: "Butuh Air Ambulance atau Evakuasi Medis?",
  text: "Konsultasikan kebutuhan pasien dan minta perkiraan biaya.",
} as const;

const groundAmbulance: ServicePageContent = {
  href: "/sewa-ambulance",
  name: "Ground Ambulance",
  description:
    "Ambulans darat dengan tenaga medis dan peralatan lengkap, untuk kondisi darurat maupun terencana.",
  hero: {
    image: "/images/ground-ambulance.jpg",
    alt: "Ambulans melaju di jalan pada malam hari",
  },
  photo: {
    image: "/images/paramedics-loading.jpg",
    alt: "Paramedis memasukkan tandu ke dalam ambulans",
  },
  smallPhoto: {
    image: "/images/patient-monitor.jpg",
    alt: "Monitor tanda vital menampilkan grafik di layar",
  },
  intro: [
    "Ambulans darat dengan tenaga medis dan peralatan lengkap, untuk kondisi darurat maupun terencana.",
    "Layanan ini juga mencakup pemulangan pasien.",
  ],
  stats: [
    { value: "24/7", label: "Siaga setiap hari" },
    { value: "±45 mnt", label: "Rata-rata waktu tiba" },
    { value: "30+", label: "Unit ambulans mitra" },
    { value: "2–3", label: "Kru medis per unit" },
  ],
  equipment: [
    "Stretcher hidrolik",
    "Tabung oksigen",
    "Monitor pasien",
    "Defibrillator (AED)",
    "Suction unit",
    "Ventilator transport",
    "Obat darurat",
  ],
  leadTime: {
    title: "Waktu Respons",
    prefix: "Ambulans tiba dalam",
    value: "30–60 menit",
    note: "Untuk wilayah perkotaan, tergantung lalu lintas",
  },
  includes: [
    "Ambulans ICU dan gawat darurat",
    "Advanced Life Support (ALS)",
    "Basic Life Support (BLS)",
    "Dokter dan paramedis berpengalaman",
    "Transfer antar rumah sakit",
    "Transfer dari rumah ke rumah sakit",
    "Transfer bandara",
    "Terapi oksigen",
    "Layanan darurat 24/7",
  ],
  steps: [
    { title: "Hubungi Hotline", text: "Sampaikan lokasi jemput, tujuan, dan kondisi pasien." },
    { title: "Penilaian Medis", text: "Koordinator medis menentukan jenis ambulans: ICU, ALS, atau BLS." },
    { title: "Ambulans Berangkat", text: "Unit terdekat dikirim lengkap dengan kru dan peralatan." },
    { title: "Serah Terima", text: "Pasien diantar dan diserahkan langsung ke tim rumah sakit tujuan." },
  ],
};

const airAmbulance: ServicePageContent = {
  href: "/air-ambulance",
  name: "Air Ambulance",
  description:
    "Pesawat yang ditata sebagai ruang ICU di udara, untuk pasien kritis maupun non-kritis.",
  hero: {
    image: "/images/rescue-helicopter.jpg",
    alt: "Helikopter penyelamat merah-putih terbang di atas pegunungan",
  },
  heroPosition: "object-[50%_80%]",
  photo: {
    image: "/images/ambulance-yellow.jpg",
    alt: "Ambulans kuning-hijau terparkir di depan gedung",
  },
  smallPhoto: {
    image: "/images/ambulance-interior.jpg",
    alt: "Bagian dalam ambulans dengan tandu, tabung oksigen, dan peralatan medis",
  },
  intro: [
    "Pesawat kami ditata sebagai ruang ICU di udara, untuk pasien kritis maupun non-kritis.",
    "Tim kami mengurus izin terbang, rumah sakit tujuan, hingga ambulans darat di kedua bandara.",
  ],
  stats: [
    { value: "6–12 jam", label: "Siap lepas landas" },
    { value: "1.500+", label: "Penerbangan medis" },
    { value: "12", label: "Negara tujuan" },
    { value: "3", label: "Pendamping keluarga" },
  ],
  equipment: [
    "Ventilator",
    "Cardiac monitor",
    "Defibrillator",
    "Infusion pump",
    "Syringe pump",
    "Suction unit",
    "Obat darurat",
  ],
  leadTime: {
    title: "Waktu Persiapan",
    prefix: "Siap terbang dalam",
    value: "6–12 jam",
    note: "Setelah medical clearance dan izin terbang terbit",
  },
  includes: [
    "Private jet air ambulance",
    "Dokter critical care dan perawat penerbangan",
    "Peralatan medis ICU",
    "Ambulans darat",
    "Pengurusan di bandara (ground handling)",
    "Medical clearance",
    "3 pendamping keluarga",
  ],
  steps: [
    { title: "Konsultasi Gratis", text: "Kirim ringkasan medis pasien dan rute yang dibutuhkan." },
    { title: "Rencana & Biaya", text: "Kami menyusun rencana penerbangan, tim medis, dan perkiraan biaya." },
    { title: "Izin & Persiapan", text: "Izin terbang, rumah sakit tujuan, dan ambulans darat diatur." },
    { title: "Terbang & Serah Terima", text: "Pasien diterbangkan dan diantar sampai ruang perawatan." },
  ],
};

const commercialStretcher: ServicePageContent = {
  href: "/commercial-stretcher",
  name: "Commercial Stretcher",
  description:
    "Pasien terbang berbaring di kabin pesawat komersial, untuk pasien yang tidak bisa duduk tetapi masih aman naik pesawat reguler.",
  hero: {
    image: "/images/ambulance-stretcher.jpg",
    alt: "Tandu dengan bantal dan selimut di dalam ambulans",
  },
  photo: {
    image: "/images/consultation.jpg",
    alt: "Seseorang berjas putih dengan stetoskop menulis di papan klip di hadapan orang lain",
  },
  intro: [
    "Pasien terbang berbaring di kabin pesawat komersial. Cocok untuk pasien yang tidak bisa duduk, tetapi masih aman naik pesawat reguler. Biayanya lebih hemat daripada air ambulance.",
    "Tenaga medis, oksigen, atau ventilator bisa disiapkan sesuai kebutuhan.",
  ],
  stats: [
    { value: "2–3 hari", label: "Waktu persiapan" },
    { value: "±60%", label: "Lebih hemat dari jet" },
    { value: "20+", label: "Maskapai rekanan" },
    { value: "2", label: "Pendamping keluarga" },
  ],
  equipment: [
    "Stretcher maskapai",
    "Oksigen portabel",
    "Monitor portabel",
    "Ventilator (sesuai kebutuhan)",
    "Suction unit",
    "Obat darurat",
  ],
  leadTime: {
    title: "Waktu Persiapan",
    prefix: "Sekitar",
    value: "2–3 hari",
    note: "Tergantung maskapai",
  },
  includes: [
    "Pengaturan stretcher dengan maskapai",
    "Dokter critical care dan perawat penerbangan",
    "Peralatan medis ICU",
    "Ambulans darat",
    "Pengurusan di bandara (ground handling)",
    "Medical clearance dan klinik bandara",
    "MEDIF dan surat Fit to Fly",
    "2 pendamping keluarga",
  ],
  steps: [
    { title: "Konsultasi Gratis", text: "Kami menilai apakah pasien aman terbang dengan pesawat reguler." },
    { title: "Dokumen Medis", text: "MEDIF dan surat Fit to Fly disiapkan bersama dokter perujuk." },
    { title: "Pemesanan Maskapai", text: "Stretcher, kursi tim medis, dan oksigen dipesan ke maskapai." },
    { title: "Terbang & Serah Terima", text: "Tim mendampingi pasien hingga diterima rumah sakit tujuan." },
  ],
};

const medicalEscort: ServicePageContent = {
  href: "/medical-escort",
  name: "Medical Escort",
  description:
    "Dokter dan perawat mendampingi pasien yang bisa duduk di penerbangan komersial dan memantau kondisinya selama perjalanan.",
  hero: {
    image: "/images/medical-escort.jpg",
    alt: "Seorang perempuan berdiri di belakang perempuan yang duduk di kursi roda di taman",
  },
  heroPosition: "object-[60%_20%]",
  photo: {
    image: "/images/ambulance-city.jpg",
    alt: "Ambulans putih bermotif kotak oranye di jalan kota",
  },
  smallPhoto: {
    image: "/images/consultation.jpg",
    alt: "Seseorang berjas putih dengan stetoskop menulis di papan klip",
  },
  intro: [
    "Dokter dan perawat mendampingi pasien yang bisa duduk di penerbangan komersial. Kondisi pasien dipantau selama perjalanan.",
    "Kelas bisnis disarankan agar pasien lebih nyaman, tetapi kelas ekonomi juga bisa.",
  ],
  stats: [
    { value: "1–2 hari", label: "Waktu persiapan" },
    { value: "800+", label: "Pasien didampingi" },
    { value: "1:1", label: "Rasio pendamping" },
    { value: "1", label: "Pendamping keluarga" },
  ],
  equipment: [
    "Oksigen portabel",
    "Pulse oximeter",
    "Tensimeter digital",
    "Kit obat darurat",
    "Kursi roda",
  ],
  leadTime: {
    title: "Waktu Persiapan",
    prefix: "Sekitar",
    value: "1–2 hari",
    note: "Tergantung ketersediaan kursi maskapai",
  },
  includes: [
    "Pengaturan tiket pesawat",
    "Dokter critical care atau perawat penerbangan",
    "Peralatan medis standar",
    "Ambulans darat",
    "Medical clearance",
    "Pengurusan di bandara (ground handling)",
    "MEDIF dan surat Fit to Fly",
    "1 pendamping keluarga",
  ],
  steps: [
    { title: "Konsultasi Gratis", text: "Ceritakan kondisi pasien dan jadwal perjalanan yang diinginkan." },
    { title: "Pilih Pendamping", text: "Dokter atau perawat dipilih sesuai kebutuhan medis pasien." },
    { title: "Tiket & Dokumen", text: "Tiket, MEDIF, dan surat Fit to Fly kami urus." },
    { title: "Berangkat Bersama", text: "Pendamping menjemput, terbang bersama, dan mengantar sampai tujuan." },
  ],
};

export const servicePages = {
  groundAmbulance,
  airAmbulance,
  commercialStretcher,
  medicalEscort,
} as const;
