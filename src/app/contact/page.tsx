import { ContactForm } from "@/components/contact/contact-form";
import { MapPlaceholder } from "@/components/contact/map-placeholder";
import { OfficeHours } from "@/components/contact/office-hours";
import { Reveal } from "@/components/landing/reveal";
import { Accordion } from "@/components/site/accordion";
import { ButtonLink } from "@/components/site/button-link";
import { ContactDetails } from "@/components/site/contact-details";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { faq } from "@/content/faq";
import { pageMetadata } from "@/lib/metadata";
import { chatHref, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Hubungi Kami",
  "Layanan air ambulance dan evakuasi medis siap 24/7. Ceritakan Kebutuhan Pasien, untuk evakuasi domestik maupun internasional.",
);

const faqTeaser = faq.slice(0, 4);

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Kontak"
        title="Hubungi Tim Medis Kami"
        subtitle="Layanan air ambulance dan evakuasi medis siap 24/7, untuk rute domestik maupun internasional."
      >
        <ButtonLink href={chatHref} variant="light" size="sm">
          {site.ctaLabel}
        </ButtonLink>
        <ButtonLink href={`tel:${site.hotline.replace(/[^\d+]/g, "")}`} variant="dark" size="sm">
          Hotline {site.hotline}
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="kontak-heading" className="py-16 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <Eyebrow label="Kontak Langsung">
              <h2
                id="kontak-heading"
                className="max-w-md text-3xl leading-tight font-bold tracking-tight text-balance text-ink md:text-[2.75rem]"
              >
                Kami Siap Membantu Kapan Pun
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-pretty text-muted">
                Untuk kondisi darurat, telepon hotline agar koordinator medis
                langsung menilai kondisi pasien. Untuk transfer terencana, isi
                formulir dan kami hubungi kembali.
              </p>
              <Reveal className="mt-8">
                <ContactDetails />
              </Reveal>
              <Reveal className="mt-3" delay={0.1}>
                <OfficeHours />
              </Reveal>
            </Eyebrow>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>

      <MapPlaceholder />

      <Section
        eyebrow="FAQ"
        title="Pertanyaan yang Sering Diajukan"
        intro="Beberapa hal yang biasanya ditanyakan keluarga sebelum menghubungi kami."
        action={
          <ButtonLink href="/faq" size="sm">
            Lihat Semua FAQ
          </ButtonLink>
        }
        className="bg-white pt-0 md:pt-0"
      >
        <Reveal>
          <Accordion items={faqTeaser} />
        </Reveal>
      </Section>
    </>
  );
}
