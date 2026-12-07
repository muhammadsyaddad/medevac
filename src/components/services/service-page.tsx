import { Reveal } from "@/components/landing/reveal";
import { ButtonLink } from "@/components/site/button-link";
import { CheckList } from "@/components/site/check-list";
import { CtaBanner } from "@/components/site/cta-banner";
import { FeatureCards } from "@/components/site/feature-cards";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { SplitIntro } from "@/components/site/split-intro";
import { StatsRow } from "@/components/site/stats-row";
import { Icon } from "@/components/ui/icons";
import { contactCta, type ServicePageContent } from "@/content/service-pages";
import { services } from "@/content/services";
import { chatHref, site } from "@/lib/site";
import { LeadTimeBlock } from "./lead-time-block";
import { ProcessSteps } from "./process-steps";

export function ServicePage({ content }: { content: ServicePageContent }) {
  const { name, hero, photo, smallPhoto, equipment, leadTime } = content;
  const summary = services.find(({ href }) => href === content.href)?.text;
  const others = services.filter(({ href }) => href !== content.href);

  return (
    <>
      <PageHero
        kicker="Layanan"
        title={name}
        subtitle={summary ?? content.description}
        image={hero.image}
        alt={hero.alt}
        position={content.heroPosition}
      >
        <ButtonLink href={chatHref} variant="light" size="sm">
          {site.ctaLabel}
        </ButtonLink>
        <ButtonLink href="/contact" variant="dark" size="sm">
          Minta Perkiraan Biaya
        </ButtonLink>
      </PageHero>

      <SplitIntro
        title={`Tentang ${name}`}
        image={photo.image}
        alt={photo.alt}
        smallImage={smallPhoto?.image}
        smallAlt={smallPhoto?.alt}
        action={
          <ButtonLink href="/contact" size="sm">
            Konsultasi Gratis
          </ButtonLink>
        }
        after={<StatsRow items={content.stats} />}
      >
        {content.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </SplitIntro>

      <Section
        eyebrow="Peralatan"
        title="Peralatan Medis yang Kami Bawa"
        intro="Peralatan disesuaikan dengan kondisi pasien setelah penilaian oleh koordinator medis."
      >
        <ul role="list" className="flex flex-wrap gap-3">
          {equipment.map((item, index) => (
            <li key={item}>
              <Reveal delay={index * 0.05}>
                <span className="inline-flex items-center gap-2.5 rounded-box bg-panel px-4 py-3 text-sm font-medium text-ink">
                  <span className="grid size-7 place-items-center rounded-full bg-brand text-white">
                    <Icon name="heart" className="size-4" />
                  </span>
                  {item}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <LeadTimeBlock leadTime={leadTime} name={name} />

      <Section
        eyebrow="Cakupan"
        title="Layanan Meliputi"
        intro={`Semua yang dibutuhkan untuk perjalanan ${name}, diatur dalam satu koordinasi.`}
      >
        <CheckList items={content.includes} variant="grid" />
      </Section>

      <Section
        eyebrow="Cara Kerja"
        title="Empat Langkah Menuju Rumah Sakit Tujuan"
        intro="Proses sederhana dan jelas, sehingga keluarga tahu apa yang terjadi di setiap tahap."
      >
        <ProcessSteps steps={content.steps} />
      </Section>

      <CtaBanner title={contactCta.title} text={contactCta.text} />

      <Section eyebrow="Lainnya" title="Layanan Lainnya">
        <FeatureCards
          columns={3}
          items={others.map((service) => ({
            title: service.title,
            text: service.text,
            href: service.href,
            icon: service.icon,
          }))}
        />
      </Section>
    </>
  );
}
