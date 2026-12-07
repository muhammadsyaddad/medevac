import { Reveal } from "@/components/landing/reveal";
import { Accordion } from "@/components/site/accordion";
import { ButtonLink } from "@/components/site/button-link";
import { CtaBanner } from "@/components/site/cta-banner";
import { PageHero } from "@/components/site/page-hero";
import { QuoteBox } from "@/components/site/quote-box";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { faqGroups } from "@/content/faq";
import { contactCta } from "@/content/service-pages";
import { pageMetadata } from "@/lib/metadata";
import { chatHref, site } from "@/lib/site";

export const metadata = pageMetadata(
  "FAQ",
  "Jawaban untuk pertanyaan yang sering diajukan tentang air ambulance, commercial stretcher, medical escort, dan ambulans darat.",
);

export default function FaqPage() {
  return (
    <>
      <PageHero
        kicker="FAQ"
        title="Tanya Jawab Seputar Evakuasi Medis"
        subtitle="Jawaban untuk pertanyaan yang paling sering diajukan keluarga pasien."
        image="/images/faq.jpg"
        alt="Stetoskop di meja, di depan tangan yang mengetik di laptop"
      />

      <section aria-labelledby="faq-heading" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <Eyebrow label="Pertanyaan Umum" className="lg:self-start lg:sticky lg:top-28">
              <h2
                id="faq-heading"
                className="max-w-md text-3xl leading-tight font-bold tracking-tight text-balance text-ink md:text-[2.75rem]"
              >
                Seputar Layanan Kami
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-pretty text-muted">
                Dari waktu persiapan, peralatan medis di kabin, hingga dokumen
                untuk berobat ke luar negeri.
              </p>
              <QuoteBox className="mt-8 max-w-md">
                Tidak menemukan jawaban? Koordinator medis kami siap 24 jam di{" "}
                <a
                  href={`tel:${site.hotline.replace(/[^\d+]/g, "")}`}
                  className="font-semibold text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                >
                  {site.hotline}
                </a>{" "}
                atau lewat email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                >
                  {site.email}
                </a>
                .
              </QuoteBox>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={chatHref} variant="brand" size="sm">
                  {site.ctaLabel}
                </ButtonLink>
                <ButtonLink href="/contact" size="sm">
                  Kirim Pertanyaan
                </ButtonLink>
              </div>
            </Eyebrow>

            <div className="grid gap-10">
              {faqGroups.map((group, index) => (
                <Reveal key={group.category} delay={index * 0.05}>
                  <h3 className="mb-4 flex items-center gap-3 text-lg font-bold tracking-tight text-ink">
                    <span className="h-px w-6 bg-brand" aria-hidden="true" />
                    {group.category}
                  </h3>
                  <Accordion items={group.items} />
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner title={contactCta.title} text={contactCta.text} />
    </>
  );
}
