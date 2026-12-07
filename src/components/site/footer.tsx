import { cacheLife } from "next/cache";
import Link from "next/link";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const columns = [
  {
    title: "Navigasi",
    links: [
      { label: "Beranda", href: "/" },
      { label: "Tentang Kami", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Kontak", href: "/contact" },
    ],
  },
  {
    title: "Layanan",
    links: [
      { label: "Air Ambulance", href: "/air-ambulance" },
      { label: "Ground Ambulance", href: "/sewa-ambulance" },
      { label: "Commercial Stretcher", href: "/commercial-stretcher" },
      { label: "Medical Escort", href: "/medical-escort" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "Semua Layanan", href: "/services" },
      { label: "RS Rekanan Singapura", href: "/hospital-singapura" },
      { label: "RS Rekanan Malaysia", href: "/hospital-malaysia" },
      { label: "FAQ", href: "/faq" },
    ],
  },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/", d: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5h.01" },
  { label: "LinkedIn", href: "https://linkedin.com/", d: "M5 9v10M5 5v.01M10 19v-6a3 3 0 016 0v6M10 9v10" },
  { label: "Facebook", href: "https://facebook.com/", d: "M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" },
  { label: "X", href: "https://x.com/", d: "M4 4l16 16M20 4L4 20" },
];

const linkClass =
  "inline-block rounded-sm py-1 text-xs text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

export async function Footer() {
  const year = await getYear();
  return (
    <footer className="relative isolate overflow-hidden bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-5 pt-14 md:px-8 md:pt-20">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_1.6fr]">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-sm font-semibold">{column.title}</h2>
              <ul className="mt-4 space-y-1.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h2 className="text-sm font-semibold">Punya Pertanyaan? Tulis ke Kami!</h2>
            <form action="/contact" method="get" className="mt-4 flex items-end gap-4">
              <label className="grow">
                <span className="sr-only">Alamat email Anda</span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={site.email}
                  className="w-full border-b border-white/40 bg-transparent py-2 text-xs text-white placeholder:text-white/50 focus:border-lime focus:outline-none"
                />
              </label>
              <button
                type="submit"
                aria-label="Kirim"
                className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
              >
                <ArrowCircle size="md" />
              </button>
            </form>
            <ul className="mt-6 flex gap-3" aria-label="Media sosial">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid size-8 place-items-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-lime hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={social.d} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-white/60">
              {site.address}
              <br />
              Hotline 24 jam: {site.hotline}
            </p>
          </div>
        </div>

        <div className="flex justify-center py-12 md:py-16">
          <Logo tone="onDark" className="h-auto w-[min(80vw,34rem)]" />
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[11px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.foundedYear}–{year} {site.name}. Hak cipta dilindungi.
          </p>
          <ul className="flex gap-5">
            <li><Link href="/faq" className="hover:text-white">Syarat &amp; Ketentuan</Link></li>
            <li><Link href="/faq" className="hover:text-white">Kebijakan Privasi</Link></li>
            <li><Link href="/contact" className="hover:text-white">Kontak</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
