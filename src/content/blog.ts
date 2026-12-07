// MOCK: artikel di bawah adalah contoh. Belum ada halaman artikel; kartu menautkan ke halaman layanan terkait.

export type BlogArticle = {
  title: string;
  excerpt: string;
  category: string;
  /** Tanggal ISO (YYYY-MM-DD). */
  date: string;
  readMinutes: number;
  image: string;
  alt: string;
  /** Halaman terkait yang sudah ada di situs. */
  href: string;
};

export const blogArticles: readonly BlogArticle[] = [
  {
    title: "Berapa Biaya Sewa Air Ambulance? Rincian dan Faktor Penentunya",
    excerpt:
      "Jenis pesawat, jarak tempuh, tim medis, izin terbang, hingga kurs dolar: semua memengaruhi harga. Kami uraikan satu per satu agar keluarga bisa menyiapkan anggaran dengan tenang.",
    category: "Biaya",
    date: "2026-11-18",
    readMinutes: 7,
    image: "/images/ambulance-speed.jpg",
    alt: "Ambulans melaju cepat di jalan bertepi pepohonan",
    href: "/air-ambulance",
  },
  {
    title: "Dokumen yang Perlu Disiapkan untuk Evakuasi Medis ke Singapura",
    excerpt:
      "Paspor, resume medis, surat rujukan, dan konfirmasi rumah sakit penerima. Daftar periksa singkat sebelum pasien diterbangkan.",
    category: "Berobat ke Luar Negeri",
    date: "2026-11-04",
    readMinutes: 5,
    image: "/images/singapore.jpg",
    alt: "Pemandangan gedung-gedung tinggi di Singapura",
    href: "/hospital-singapura",
  },
  {
    title: "Commercial Stretcher atau Air Ambulance, Mana yang Tepat?",
    excerpt:
      "Keduanya membawa pasien berbaring, tetapi kebutuhan medis, waktu persiapan, dan biayanya berbeda jauh.",
    category: "Perbandingan",
    date: "2026-10-21",
    readMinutes: 6,
    image: "/images/ambulance-stretcher.jpg",
    alt: "Tandu dengan bantal dan selimut di dalam ambulans",
    href: "/commercial-stretcher",
  },
  {
    title: "Tips untuk Keluarga yang Mendampingi Pasien di Pesawat",
    excerpt:
      "Apa yang boleh dibawa, berapa orang yang bisa ikut, dan bagaimana menjaga pasien tetap nyaman selama penerbangan.",
    category: "Proses",
    date: "2026-10-09",
    readMinutes: 4,
    image: "/images/medical-escort.jpg",
    alt: "Petugas medis mendampingi pasien dalam perjalanan",
    href: "/medical-escort",
  },
  {
    title: "Bolehkah Pasien Stroke Terbang? Ini Pertimbangan Medisnya",
    excerpt:
      "Kapan pasien stroke dinilai aman untuk diterbangkan dan peralatan apa yang wajib ada di kabin.",
    category: "Kondisi Pasien",
    date: "2026-09-25",
    readMinutes: 6,
    image: "/images/patient-monitor.jpg",
    alt: "Monitor tanda vital menampilkan grafik di layar",
    href: "/air-ambulance",
  },
  {
    title: "Langkah demi Langkah Memesan Evakuasi Medis",
    excerpt:
      "Dari telepon pertama ke hotline hingga pasien tiba di ruang perawatan: begini alur kerja tim kami.",
    category: "Proses",
    date: "2026-09-12",
    readMinutes: 5,
    image: "/images/consultation.jpg",
    alt: "Dokter berjas putih berdiskusi dengan keluarga pasien",
    href: "/contact",
  },
  {
    title: "Berobat ke Penang dan Kuala Lumpur: Persiapan dari Indonesia",
    excerpt:
      "Rute favorit pasien Sumatra dan Kalimantan. Kenali rumah sakit rujukan dan pilihan transportasinya.",
    category: "Berobat ke Luar Negeri",
    date: "2026-08-28",
    readMinutes: 5,
    image: "/images/malaysia.jpg",
    alt: "Pemandangan kota di Malaysia",
    href: "/hospital-malaysia",
  },
  {
    title: "Peran Ambulans Darat dalam Evakuasi Udara",
    excerpt:
      "Penerbangan hanya separuh perjalanan. Ambulans darat menjemput dari rumah sakit asal dan mengantar dari bandara tujuan.",
    category: "Dasar",
    date: "2026-08-14",
    readMinutes: 4,
    image: "/images/ground-ambulance.jpg",
    alt: "Ambulans melaju di jalan pada malam hari",
    href: "/sewa-ambulance",
  },
];
