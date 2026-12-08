import { ButtonLink } from "@/components/site/button-link";
import { CtaBanner } from "@/components/site/cta-banner";
import { FeatureCards, type FeatureCard } from "@/components/site/feature-cards";
import { GlobePresence } from "@/components/site/globe-presence";
import { LogoMarquee } from "@/components/site/logo-marquee";
import { PageHero } from "@/components/site/page-hero";
import { RedBand } from "@/components/site/red-band";
import { Section } from "@/components/site/section";
import { SplitIntro } from "@/components/site/split-intro";
import { StatsRow } from "@/components/site/stats-row";
import { Testimonials } from "@/components/site/testimonials";
import { WhyUs } from "@/components/site/why-us";
import { WordReveal } from "@/components/site/word-reveal";
import { stats } from "@/content/home";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { chatHref, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Air Ambulance Indonesia 24 Jam",
  "Evakuasi medis udara 24 jam untuk pasien di dalam dan luar negeri, lengkap dengan dokter dan peralatan ICU.",
);

const features: readonly FeatureCard[] = [
  {
    title: "Pasien Selalu Terlindungi",
    text: "Dokter, perawat, dan alat ICU mendampingi dari tempat tidur asal sampai rumah sakit tujuan.",
    icon: "shield",
    href: "/services",
  },
  {
    title: "Koordinator Medis 24/7",
    text: "Hotline dijawab tim medis kapan pun, termasuk hari libur.",
    icon: "clock",
    href: "/contact",
  },
  {
    title: "Pantau Setiap Tahap Perjalanan",
    text: "Keluarga mendapat kabar rutin: jadwal terbang, kondisi pasien, dan waktu tiba.",
    icon: "pin",
    href: "/about",
  },
  {
    title: "Antar Aman Sampai Rumah Sakit",
    text: "Ambulans darat menjemput di bandara dan mengantar langsung ke ruang perawatan.",
    icon: "ambulance",
    href: "/sewa-ambulance",
  },
];

export default function Home() {
  return (
    <>
      <PageHero
        large
        image="/images/ground-ambulance.jpg"
        alt="Ambulans melaju dengan lampu darurat menyala"
        title="Lebih dari Sekadar Ambulans"
        subtitle="Ambulans darat, evakuasi udara, dan pendampingan medis 24 jam untuk pasien di Indonesia dan Asia, dari tempat tidur asal sampai rumah sakit tujuan."
      >
        <ButtonLink href={chatHref} variant="light" size="md">
          {site.ctaLabel}
        </ButtonLink>
        <ButtonLink href="/contact" variant="dark" size="md">
          Minta Perkiraan Biaya
        </ButtonLink>
      </PageHero>

      <SplitIntro
        title="Menjangkau Asia, Jaringan Kami Menghubungkan Rumah Sakit Terbaik"
        image="/images/ambulance-road.jpg"
        alt="Ambulans putih melaju di jalan kota"
        smallImage="/images/ambulance-interior.jpg"
        smallAlt="Bagian dalam ambulans dengan tandu, tabung oksigen, dan peralatan medis"
        action={
          <ButtonLink href="/contact" size="sm">
            Minta Perkiraan Biaya
          </ButtonLink>
        }
        after={<StatsRow items={stats} />}
      >
        <p>
          Armada ambulans ICU kami dilengkapi alat medis dan tenaga kesehatan
          berpengalaman. Untuk jarak jauh, kami lanjutkan dengan evakuasi udara
          sampai pasien tiba di rumah sakit tujuan, domestik maupun internasional.
        </p>
      </SplitIntro>

      <LogoMarquee />

      <Section
        eyebrow="Layanan Medis"
        title="Evakuasi Pasien dengan Aman dan Cepat"
        intro="Kami mengurus seluruh perjalanan: rumah sakit, tim medis, penerbangan, dan ambulans darat, sehingga keluarga bisa fokus pada pasien."
        action={
          <ButtonLink href="/services" size="sm">
            Lihat Semua Layanan
          </ButtonLink>
        }
      >
        <FeatureCards items={features} />
      </Section>

      <RedBand
        title="Pilih Cara Pasien Diterbangkan"
        links={services.map((service) => ({ label: service.title, href: service.href }))}
      />

      <WhyUs
        title="Mitra Tepercaya untuk Evakuasi Medis"
        intro={
          <p>
            Dokter dan perawat kami membawa alat sesuai kondisi pasien:
            ventilator, oksigen, monitor, infusion pump, dan peralatan darurat.
          </p>
        }
        points={["Konsultasi & perkiraan biaya gratis", "Tim medis berpengalaman", "Rute domestik & internasional"]}
        quote="Kami bekerja sama dengan rumah sakit rujukan di Singapura dan Malaysia, sehingga kamar dan dokter penerima sudah siap saat pasien tiba."
        image="/images/patient-monitor.jpg"
        alt="Monitor tanda vital menampilkan grafik di layar"
        position="object-[55%_50%]"
      />

      <WordReveal
        parts={[
          `Bersama ${site.name}, perjalanan medis`,
          { image: "/images/ambulance-speed.jpg" },
          "berubah dari situasi panik menjadi rencana yang tenang, dengan tim",
          { image: "/images/paramedics-tunnel.jpg" },
          "yang siap 24 jam dan jaringan rumah sakit",
          { image: "/images/singapore.jpg" },
          "di seluruh Asia.",
        ]}
      />

      <GlobePresence />

      <Testimonials />

      <CtaBanner
        title="Butuh Air Ambulance atau Evakuasi Medis?"
        text="Konsultasikan kebutuhan pasien secara gratis dan minta perkiraan biaya. Tim kami siap 24 jam."
      />
    </>
  );
}
