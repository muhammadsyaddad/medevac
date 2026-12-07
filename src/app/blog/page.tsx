import { ArticleGrid, FeaturedArticle } from "@/components/blog/article-cards";
import { ButtonLink } from "@/components/site/button-link";
import { CtaBanner } from "@/components/site/cta-banner";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { blogArticles } from "@/content/blog";
import { contactCta } from "@/content/service-pages";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Blog",
  "Tema seputar air ambulance: dasar, biaya, perbandingan layanan, kondisi pasien, proses, dan berobat ke luar negeri.",
);

export default function BlogPage() {
  const [featured, ...rest] = blogArticles;

  return (
    <>
      <PageHero
        kicker="Blog"
        title="Panduan Evakuasi Medis untuk Keluarga"
        subtitle="Seputar air ambulance, dari pengertian dan biaya hingga proses pemesanan dan berobat ke luar negeri."
        image="/images/ambulance-red.jpg"
        alt="Ambulans merah melaju di jalan raya"
      />

      <Section
        eyebrow="Artikel Pilihan"
        title="Bacaan Utama Pekan Ini"
        intro="Pertanyaan yang paling sering kami terima dari keluarga pasien, kami jawab dalam artikel singkat."
      >
        {featured ? <FeaturedArticle article={featured} /> : null}
      </Section>

      <Section
        eyebrow="Artikel Terbaru"
        title="Semua Artikel"
        intro="Biaya, dokumen, perbandingan layanan, dan tips perjalanan pasien."
        action={
          <ButtonLink href="/faq" size="sm">
            Lihat FAQ
          </ButtonLink>
        }
        className="pt-0 md:pt-0"
      >
        <ArticleGrid articles={rest} />
      </Section>

      <CtaBanner title={contactCta.title} text={contactCta.text} />
    </>
  );
}
