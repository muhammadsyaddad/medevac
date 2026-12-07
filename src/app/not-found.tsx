import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/ui/container";
import { Swirl } from "@/components/ui/swirl";
import { pageMetadata } from "@/lib/metadata";
import { chatHref, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Halaman Tidak Ditemukan",
  "Halaman yang Anda cari tidak tersedia atau sudah dipindahkan.",
);

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-brand text-white">
      <Swirl className="-z-10" />
      <Container className="flex min-h-[max(32rem,min(calc(100svh-4rem),48rem))] flex-col items-center justify-center py-20 text-center">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(7rem,26vw,16rem)] leading-none font-bold tracking-tighter text-white/95"
        >
          4<span className="text-lime">0</span>4
        </p>
        <h1 className="mt-4 max-w-2xl text-[clamp(1.75rem,4vw,3rem)] leading-tight font-bold tracking-tight text-balance">
          <span className="sr-only">Error 404: </span>Halaman Tidak Ditemukan
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-balance text-white/85 md:text-base">
          Halaman yang Anda cari tidak tersedia atau sudah dipindahkan. Butuh
          bantuan segera? Tim medis kami tetap siap 24 jam.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/" variant="light" size="sm">
            Kembali ke Beranda
          </ButtonLink>
          <ButtonLink href="/contact" variant="dark" size="sm">
            Hubungi Kami
          </ButtonLink>
          <ButtonLink href={chatHref} variant="outline" size="sm">
            {site.ctaLabel}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
