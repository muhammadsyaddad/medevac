import { Achievements } from "@/components/about/achievements";
import { values } from "@/components/about/about-data";
import { Milestones } from "@/components/about/milestones";
import { Team } from "@/components/about/team";
import { ButtonLink } from "@/components/site/button-link";
import { CtaBanner } from "@/components/site/cta-banner";
import { FeatureCards } from "@/components/site/feature-cards";
import { GlobePresence } from "@/components/site/globe-presence";
import { LogoMarquee } from "@/components/site/logo-marquee";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { SplitIntro } from "@/components/site/split-intro";
import { Testimonials } from "@/components/site/testimonials";
import { pageMetadata } from "@/lib/metadata";
import { chatHref, site } from "@/lib/site";

export const metadata = pageMetadata(
  "Tentang Kami",
  `${site.name} menyediakan air ambulance dan evakuasi medis di dalam dan luar negeri, dengan keselamatan pasien sebagai pertimbangan utama.`,
);

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Tentang Kami"
        title="Mendampingi Pasien dari Tempat Tidur ke Tempat Tidur"
        subtitle={`Layanan air ambulance dan evakuasi medis di Indonesia dan Asia sejak ${site.foundedYear}.`}
        image="/images/paramedics-tunnel.jpg"
        alt="Dua paramedis berseragam di belakang ambulans yang pintunya terbuka"
        position="object-[50%_70%]"
      >
        <ButtonLink href={chatHref} variant="light" size="sm">
          {site.ctaLabel}
        </ButtonLink>
        <ButtonLink href="/services" variant="dark" size="sm">
          Lihat Layanan
        </ButtonLink>
      </PageHero>

      <SplitIntro
        title="Berawal dari Satu Pertanyaan: Bagaimana Pasien Bisa Pindah dengan Aman?"
        image="/images/consultation.jpg"
        alt="Dokter memegang pena di atas formulir, berhadapan dengan seseorang di meja konsultasi"
        smallImage="/images/ambulance-cabin.jpg"
        smallAlt="Kabin ambulans dengan kursi petugas dan tandu"
        action={
          <ButtonLink href="/contact" size="sm">
            Hubungi Tim Kami
          </ButtonLink>
        }
        after={<Achievements />}
      >
        <p>
          {`${site.name} menyediakan air ambulance dan evakuasi medis di dalam dan luar negeri. Setiap pasien punya kebutuhan berbeda, jadi kami merencanakan perjalanan dengan keselamatan pasien sebagai pertimbangan utama.`}
        </p>
        <p>
          Pesawat kami membawa fasilitas setara ICU, dokter, dan tenaga kesehatan.
          Kami mengoordinasikan perjalanan dari penjemputan sampai rumah sakit
          tujuan agar perawatan tidak terputus.
        </p>
      </SplitIntro>

      <Section
        eyebrow="Nilai Kami"
        title="Prinsip yang Kami Pegang di Setiap Misi"
        intro="Empat komitmen yang menjadi dasar setiap keputusan tim, dari konsultasi pertama sampai pasien diterima rumah sakit."
      >
        <FeatureCards items={values} />
      </Section>

      <Section
        eyebrow="Perjalanan Kami"
        title="Tumbuh Bersama Pasien dan Keluarga"
        intro="Dari layanan ambulans darat di Jakarta menjadi jaringan evakuasi medis yang menjangkau Asia."
      >
        <Milestones />
      </Section>

      <LogoMarquee />

      <GlobePresence />

      <Section
        eyebrow="Tim Kami"
        title="Orang-orang di Balik Setiap Evakuasi"
        intro="Dokter, perawat penerbangan, dan koordinator yang siap 24 jam untuk pasien Anda."
      >
        <Team />
      </Section>

      <Testimonials />

      <CtaBanner
        title="Siap Membantu Anda 24 Jam"
        text="Tim kami siap memberi informasi, konsultasi, dan solusi evakuasi. Mitra tepercaya Anda untuk evakuasi medis."
      />
    </>
  );
}
