# Yang harus diperiksa sebelum situs terbit

Situs masih meminta mesin pencari untuk tidak menampilkannya. Setelah semua bagian di bawah selesai, hapus `robots` di `src/app/layout.tsx`.

## 1. Ganti data mock

Desain baru memakai data contoh (MOCK) agar tidak ada bagian kosong. Semua harus diganti dengan data asli.

- [ ] `src/lib/site.ts`: nama brand, `whatsappUrl`, hotline, telepon, email, alamat, Instagram, tahun berdiri
- [ ] `src/content/home.ts`: statistik, nama mitra di strip logo (fiktif), testimoni (fiktif), lokasi di globe, jumlah negara
- [ ] `src/content/service-pages.ts`: statistik, peralatan, waktu persiapan, dan langkah per layanan
- [ ] `src/content/hospitals.ts`: spesialisasi dan jarak dari bandara
- [ ] `src/components/about/about-data.ts` dan `achievements.tsx`: nilai, tonggak sejarah, tim (fiktif), angka pencapaian
- [ ] `src/content/blog.ts`: artikel contoh (belum ada halaman artikel; kartu menuju halaman layanan terkait)
- [ ] `src/content/faq.ts`: pertanyaan bertanda `// MOCK`
- [ ] `src/components/contact/office-hours.tsx`: jam operasional
- [ ] Foto ambulans baru dari Unsplash: cek lisensi tiap foto (lihat `public/images/CREDITS.md`). Foto `rescue-helicopter.jpg` memperlihatkan livery operator nyata; ganti dengan foto armada sendiri bila ada.
- [ ] Foto lama yang tak terpakai lagi boleh dihapus: `hero.jpg`, `jet-tarmac.jpg`, `cabin.jpg`, `blog.jpg`, `commercial-stretcher.jpg`, `feature-response.jpg`, `feature-safety.jpg`, `aircraft-cutout.png`
- [ ] Footer: tautan media sosial masih ke beranda tiap platform; "Syarat & Ketentuan" dan "Kebijakan Privasi" masih ke /faq

## 2. Pastikan klaim benar

Klaim ini berasal dari teks yang bertanda [CEK] dan sekarang sudah tampil.

| Klaim | File |
|---|---|
| Konsultasi gratis | `src/app/page.tsx` |
| 3 pendamping keluarga (Air Ambulance) | `src/content/service-pages.ts` |
| 2 pendamping keluarga (Commercial Stretcher) | `src/content/service-pages.ts` |
| 1 pendamping keluarga (Medical Escort) | `src/content/service-pages.ts` |
| Persiapan stretcher sekitar 2–3 hari | `src/content/service-pages.ts`, `src/content/faq.ts` |
| Air ambulance siap dalam beberapa jam | `src/content/faq.ts` |
| 10+ tahun, 2.000+ evakuasi, 50+ perusahaan, 25+ tenaga medis | `src/components/about/achievements.tsx` |
| Jangkauan: Singapura, Malaysia, Tiongkok | `src/app/about/page.tsx` |
| Evakuasi ke Singapura, Malaysia, Thailand, Australia | `src/content/faq.ts` |
| Daftar rumah sakit rekanan | `src/content/hospitals.ts` |

Kalau rumah sakit belum bekerja sama, hapus namanya dan ganti kata "Rekanan" di menu dan halaman rumah sakit.

Klaim lain tanpa tanda [CEK] juga perlu dibaca, misalnya layanan 24 jam, peralatan ICU, dan kalimat "Pesawat kami".

## 3. Putuskan

- [ ] Medical Escort: pengantar menulis "dokter dan perawat", daftar layanan menulis "dokter atau perawat".
- [ ] Hotline dan telepon: dua nomor berbeda atau satu nomor yang sama?
- [ ] Foto hero Beranda menampilkan kabin helikopter, bukan kabin pesawat.
- [ ] Izin memakai struktur dan teks dari situs referensi.
- [ ] Izin orang yang tampak di foto stok. Sumber foto ada di `public/images/CREDITS.md`.
