"use client";

import { useId, useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const serviceOptions = [
  "Air Ambulance",
  "Commercial Stretcher",
  "Medical Escort",
  "Ground Ambulance",
  "Belum tahu, butuh konsultasi",
] as const;

const fieldClass =
  "mt-1.5 block w-full rounded-box border border-black/10 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus-visible:border-charcoal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-charcoal";
const labelClass = "block text-xs font-medium text-ink";

/**
 * Formulir tanpa backend: saat dikirim, isi formulir disusun menjadi pesan
 * WhatsApp ke `site.whatsappUrl`, atau email (mailto) bila WhatsApp tidak tersedia.
 */
export function ContactForm() {
  const id = useId();
  const [sent, setSent] = useState(false);
  const channel = site.whatsappUrl ? "WhatsApp" : "email";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const lines = [
      `Halo ${site.name}, saya ingin berkonsultasi.`,
      "",
      `Nama: ${get("nama")}`,
      `Telepon: ${get("telepon")}`,
      ...(get("email") ? [`Email: ${get("email")}`] : []),
      `Layanan: ${get("layanan")}`,
      `Lokasi asal: ${get("asal")}`,
      `Tujuan: ${get("tujuan")}`,
      "",
      get("pesan"),
    ];
    const text = lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();

    const url = site.whatsappUrl
      ? `${site.whatsappUrl}?text=${encodeURIComponent(text)}`
      : `mailto:${site.email}?subject=${encodeURIComponent(
          `Permintaan konsultasi: ${get("layanan")}`,
        )}&body=${encodeURIComponent(text)}`;

    if (site.whatsappUrl) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = url;
    }
    setSent(true);
  }

  const f = (name: string) => `${id}-${name}`;

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby={f("title")}
      className="rounded-box bg-panel p-6 md:p-8"
    >
      <h2 id={f("title")} className="text-2xl font-bold tracking-tight text-ink md:text-3xl">
        Ceritakan Kebutuhan Pasien
      </h2>
      <p className="mt-2 text-xs leading-relaxed text-muted md:text-sm">
        Isi formulir lalu kirim lewat {channel}. Kolom bertanda{" "}
        <span aria-hidden="true" className="text-brand">*</span>
        <span className="sr-only">bintang</span> wajib diisi.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={f("nama")} className={labelClass}>
            Nama lengkap <span aria-hidden="true" className="text-brand">*</span>
          </label>
          <input id={f("nama")} name="nama" required autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor={f("telepon")} className={labelClass}>
            Nomor telepon / WhatsApp <span aria-hidden="true" className="text-brand">*</span>
          </label>
          <input
            id={f("telepon")}
            name="telepon"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="08xx-xxxx-xxxx"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={f("email")} className={labelClass}>
            Email
          </label>
          <input id={f("email")} name="email" type="email" autoComplete="email" className={fieldClass} />
        </div>
        <div>
          <label htmlFor={f("layanan")} className={labelClass}>
            Jenis layanan <span aria-hidden="true" className="text-brand">*</span>
          </label>
          <select id={f("layanan")} name="layanan" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Pilih layanan
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={f("asal")} className={labelClass}>
            Lokasi asal pasien <span aria-hidden="true" className="text-brand">*</span>
          </label>
          <input
            id={f("asal")}
            name="asal"
            required
            placeholder="Mis. RS di Balikpapan"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={f("tujuan")} className={labelClass}>
            Tujuan <span aria-hidden="true" className="text-brand">*</span>
          </label>
          <input
            id={f("tujuan")}
            name="tujuan"
            required
            placeholder="Mis. RS di Singapura"
            className={fieldClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={f("pesan")} className={labelClass}>
            Kondisi pasien & pesan
          </label>
          <textarea
            id={f("pesan")}
            name="pesan"
            rows={4}
            placeholder="Diagnosis, kebutuhan oksigen/ventilator, rencana tanggal, jumlah pendamping…"
            className={`${fieldClass} resize-y`}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-box bg-brand px-7 text-sm font-medium text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          Kirim via {channel}
        </button>
        <p role="status" className="text-xs text-muted">
          {sent ? `Pesan sudah disiapkan di ${channel}. Tinggal tekan kirim.` : ""}
        </p>
      </div>
    </form>
  );
}
