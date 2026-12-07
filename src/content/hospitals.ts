// MOCK: spesialisasi, kota, dan jarak dari bandara adalah data contoh (perkiraan).
// Verifikasi dengan rumah sakit sebelum situs terbit.

export type Hospital = {
  name: string;
  city: string;
  specialties: readonly string[];
  /** Perkiraan jarak dari bandara internasional utama. */
  distance: string;
  /** Tautan detail opsional (halaman internal atau situs rumah sakit). */
  href?: string;
};

export type HospitalCountry = {
  /** Path halaman, untuk menautkan negara lain. */
  href: string;
  name: string;
  image: string;
  alt: string;
  /** Penekanan akses: "lebih cepat" atau "lebih mudah". */
  access: string;
  scheduleHelp: string;
  medicalTeam: string;
  /** Nama bandara rujukan untuk jarak. */
  airport: string;
  hospitals: readonly Hospital[];
};

export const singapore: HospitalCountry = {
  name: "Singapura",
  href: "/hospital-singapura",
  airport: "Bandara Changi",
  image: "/images/singapore.jpg",
  alt: "Gedung-gedung tinggi dan bianglala di tepi teluk Singapura saat senja",
  access: "lebih cepat",
  scheduleHelp: "Mencari jadwal konsultasi secepat mungkin sesuai ketersediaan",
  medicalTeam: "Dokter spesialis, perawat ICU, dan alat medis lengkap",
  hospitals: [
    {
      name: "Mount Elizabeth Hospital",
      city: "Orchard",
      specialties: ["Jantung", "Onkologi", "Bedah Saraf"],
      distance: "± 22 km",
    },
    {
      name: "Mount Elizabeth Novena Hospital",
      city: "Novena",
      specialties: ["Onkologi", "Ortopedi", "Transplantasi"],
      distance: "± 21 km",
    },
    {
      name: "Gleneagles Hospital Singapore",
      city: "Tanglin",
      specialties: ["Hati", "Transplantasi", "Pediatri"],
      distance: "± 24 km",
    },
    {
      name: "Farrer Park Hospital",
      city: "Farrer Park",
      specialties: ["Ortopedi", "Bedah Umum", "Kardiologi"],
      distance: "± 19 km",
    },
    {
      name: "Parkway East Hospital",
      city: "Joo Chiat",
      specialties: ["Kebidanan", "Penyakit Dalam", "Gastroenterologi"],
      distance: "± 11 km",
    },
    {
      name: "Raffles Hospital",
      city: "Bugis",
      specialties: ["Kardiologi", "Fertilitas", "Check-up"],
      distance: "± 18 km",
    },
    {
      name: "National University Hospital (NUH)",
      city: "Kent Ridge",
      specialties: ["Trauma", "Pediatri", "Onkologi"],
      distance: "± 32 km",
    },
    {
      name: "Singapore General Hospital (SGH)",
      city: "Outram",
      specialties: ["Luka Bakar", "Transplantasi", "Neurologi"],
      distance: "± 22 km",
    },
  ],
};

export const malaysia: HospitalCountry = {
  name: "Malaysia",
  href: "/hospital-malaysia",
  airport: "KLIA",
  image: "/images/malaysia.jpg",
  alt: "Pemandangan kota Kuala Lumpur dengan menara dan pegunungan berkabut",
  access: "lebih mudah",
  scheduleHelp: "Mencari jadwal konsultasi sesuai ketersediaan",
  medicalTeam: "Dokter, perawat ICU, dan alat medis lengkap",
  hospitals: [
    {
      name: "Gleneagles Hospital Kuala Lumpur",
      city: "Kuala Lumpur",
      specialties: ["Kardiologi", "Onkologi", "Ortopedi"],
      distance: "± 55 km",
    },
    {
      name: "Prince Court Medical Centre",
      city: "Kuala Lumpur",
      specialties: ["Bedah Saraf", "Kardiologi", "Fertilitas"],
      distance: "± 57 km",
    },
    {
      name: "Sunway Medical Centre",
      city: "Subang Jaya",
      specialties: ["Onkologi", "Ortopedi", "Pediatri"],
      distance: "± 50 km",
    },
    {
      name: "Subang Jaya Medical Centre (SJMC)",
      city: "Subang Jaya",
      specialties: ["Jantung", "Ginjal", "Bedah Umum"],
      distance: "± 48 km",
    },
    {
      name: "Pantai Hospital Kuala Lumpur",
      city: "Bangsar",
      specialties: ["Ortopedi", "Kebidanan", "Gastroenterologi"],
      distance: "± 53 km",
    },
    {
      name: "Pantai Hospital Penang",
      city: "Bayan Lepas",
      specialties: ["Kardiologi", "Onkologi", "Check-up"],
      distance: "± 6 km dari Bandara Penang",
    },
    {
      name: "KPJ Ampang Puteri Specialist Hospital",
      city: "Ampang",
      specialties: ["Penyakit Dalam", "Bedah Umum", "Urologi"],
      distance: "± 65 km",
    },
    {
      name: "Institut Jantung Negara (IJN)",
      city: "Kuala Lumpur",
      specialties: ["Jantung", "Bedah Toraks", "Kateterisasi"],
      distance: "± 58 km",
    },
  ],
};

export const hospitalSubtitle =
  "Kami membantu mengatur konsultasi spesialis, rawat inap, dan transportasi medis.";

export const coordinationServices = (country: string): readonly string[] => [
  "Jadwal konsultasi dokter spesialis",
  "Proses rawat inap",
  "Ketersediaan kamar dan ICU*",
  "Komunikasi dengan International Patient Centre",
  "Pengiriman resume medis dan dokumen pendukung",
  "Air ambulance, commercial stretcher, dan medical escort",
  `Ambulans darat di ${country}`,
  "Layanan bed to bed, dari lokasi pasien sampai rumah sakit tujuan",
  "Koordinasi medis 24 jam",
];

/** Langkah proses rujukan, untuk blok "Mengapa Kami". */
export const referralSteps = (country: HospitalCountry): readonly string[] => [
  "Kirim resume medis, kami cocokkan dengan rumah sakit yang tepat",
  `Jadwal dokter dan kamar di ${country.name} dikonfirmasi sebelum berangkat`,
  "Tim medis mendampingi penerbangan dan ambulans dari bandara",
  "Serah terima langsung ke International Patient Centre",
];
