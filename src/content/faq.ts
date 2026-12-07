import type { QuestionAnswer } from "@/components/site/accordion";

export type FaqGroup = { category: string; items: readonly QuestionAnswer[] };

// Pertanyaan bertanda MOCK adalah contoh tambahan; periksa sebelum terbit.
export const faqGroups: readonly FaqGroup[] = [
  {
    category: "Layanan & Waktu Persiapan",
    items: [
      {
        question: "Seberapa cepat air ambulance bisa disiapkan?",
        answer:
          "Umumnya dalam beberapa jam, tergantung pesawat, izin terbang, dan kondisi pasien.",
      },
      {
        question: "Berapa lama memesan commercial stretcher?",
        answer: "Sekitar 2–3 hari, tergantung persetujuan maskapai dan rute.",
      },
      {
        question: "Apakah medical escort bisa memakai pesawat komersial?",
        answer: "Bisa, untuk rute domestik maupun internasional.",
      },
      {
        question: "Apa beda air ambulance dan commercial stretcher?",
        answer:
          "Air ambulance memakai pesawat khusus berfasilitas ICU untuk pasien kritis. Commercial stretcher memakai pesawat komersial untuk pasien stabil.",
      },
      {
        question: "Apakah ada ambulans darat?",
        answer: "Ada, dari rumah sakit atau bandara sampai lokasi tujuan.",
      },
      {
        question: "Apakah layanan buka 24 jam?",
        answer: "Ya, 24/7 untuk kondisi darurat maupun transfer terencana.",
      },
    ],
  },
  {
    category: "Kondisi Pasien & Peralatan",
    items: [
      {
        question: "Alat medis apa yang tersedia di pesawat?",
        answer:
          "Sesuai kebutuhan: ventilator, cardiac monitor, sistem oksigen, syringe pump, dan stretcher ICU.",
      },
      {
        question: "Apakah pasien dengan oksigen bisa bepergian?",
        answer:
          "Bisa dibantu. Kami mengurus oksigen dan medical clearance sesuai kondisi pasien dan aturan maskapai.",
      },
      // MOCK
      {
        question: "Berapa anggota keluarga yang boleh ikut mendampingi?",
        answer:
          "Pada air ambulance biasanya satu sampai dua pendamping, tergantung jenis pesawat dan ruang kabin. Pada commercial stretcher, pendamping membeli kursi penumpang biasa.",
      },
    ],
  },
  {
    category: "Rute Internasional & Dokumen",
    items: [
      {
        question: "Apakah melayani evakuasi internasional?",
        answer: "Ya, termasuk Singapura, Malaysia, Thailand, dan Australia.",
      },
      // MOCK
      {
        question: "Dokumen apa yang perlu disiapkan untuk evakuasi ke luar negeri?",
        answer:
          "Paspor pasien dan pendamping, resume medis terbaru, serta surat penerimaan dari rumah sakit tujuan. Tim kami membantu mengurus izin terbang dan koordinasi imigrasi.",
      },
      // MOCK
      {
        question: "Apakah bisa dibantu mencarikan rumah sakit tujuan?",
        answer:
          "Bisa. Kami bekerja sama dengan rumah sakit rujukan di Singapura dan Malaysia dan membantu memastikan kamar serta dokter penerima sudah siap.",
      },
    ],
  },
  {
    category: "Biaya & Pemesanan",
    items: [
      {
        question: "Bagaimana cara meminta penawaran harga?",
        answer:
          "Hubungi WhatsApp atau email. Sertakan kondisi pasien, lokasi jemput, tujuan, dan kebutuhan medis.",
      },
      // MOCK
      {
        question: "Apakah biaya bisa ditanggung asuransi?",
        answer:
          "Sebagian asuransi kesehatan dan perjalanan menanggung evakuasi medis. Kami dapat menyiapkan dokumen yang dibutuhkan untuk klaim ke pihak asuransi.",
      },
      // MOCK
      {
        question: "Kapan pembayaran dilakukan?",
        answer:
          "Umumnya sebelum penerbangan dijadwalkan, setelah keluarga menyetujui rincian biaya. Untuk kasus darurat, tim kami akan menjelaskan opsi yang tersedia.",
      },
    ],
  },
];

export const faq: readonly QuestionAnswer[] = faqGroups.flatMap((group) => group.items);
