import { ButtonLink } from "@/components/site/button-link";
import { CtaBanner } from "@/components/site/cta-banner";
import { FeatureCards } from "@/components/site/feature-cards";
import { PageHero } from "@/components/site/page-hero";
import { RedBand } from "@/components/site/red-band";
import { Section } from "@/components/site/section";
import { WhyUs } from "@/components/site/why-us";
import { contactCta } from "@/content/service-pages";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { chatHref, site } from "@/lib/site";

const subtitle =
  "Layanan air ambulance dan evakuasi medis profesional, domestik dan internasional";

export const metadata = pageMetadata("Layanan", `${subtitle}.`);

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Layanan"
        title="Layanan Evakuasi Medis Kami"
        subtitle={`${subtitle}.`}
        image="/images/ambulance-interior.jpg"
        alt="Bagian dalam ambulans dengan tandu, tabung oksigen, dan peralatan medis"
      >
        <ButtonLink href={chatHref} variant="light" size="sm">
          {site.ctaLabel}
        </ButtonLink>
        <ButtonLink href="/contact" variant="dark" size="sm">
          Minta Perkiraan Biaya
        </ButtonLink>
      </PageHero>

      <Section
        eyebrow="Layanan"
        title="Pilih Layanan Sesuai Kondisi Pasien"
        intro={
          <p>
            {site.name} membantu memindahkan pasien antarkota dan antarnegara: pasien
            kritis, transfer ICU, pasien dengan ventilator, pemulangan dari luar
            negeri, dan pendampingan selama terbang.
          </p>
        }
        action={
          <ButtonLink href="/contact" size="sm">
            Konsultasi Gratis
          </ButtonLink>
        }
      >
        <FeatureCards
          items={services.map((service) => ({
            title: service.title,
            text: service.text,
            href: service.href,
            icon: service.icon,
          }))}
        />
      </Section>

      <WhyUs
        eyebrow="Keunggulan"
        title="Satu Tim untuk Seluruh Perjalanan Pasien"
        intro={
          <p>
            Dari penilaian medis pertama hingga serah terima di rumah sakit tujuan,
            satu koordinator mendampingi keluarga di setiap tahap.
          </p>
        }
        points={[
          "Respons cepat, koordinasi evakuasi medis 24/7",
          "Dokter dan perawat penerbangan berpengalaman",
          "Transfer domestik dan internasional",
        ]}
        quote="Tidak yakin layanan mana yang tepat? Ceritakan kondisi pasien, dan tim medis kami akan merekomendasikan pilihan paling aman dan hemat."
        image="/images/paramedics-loading.jpg"
        alt="Paramedis memasukkan tandu ke dalam ambulans"
        reverse
      />

      <RedBand
        title="Lihat Detail Setiap Layanan"
        links={services.map((service) => ({ label: service.title, href: service.href }))}
      />

      <CtaBanner title={contactCta.title} text={contactCta.text} />
    </>
  );
}
