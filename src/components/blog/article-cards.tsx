import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/landing/reveal";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import type { BlogArticle } from "@/content/blog";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function Meta({ article, light = false }: { article: BlogArticle; light?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-xs ${light ? "text-white/80" : "text-muted"}`}>
      <time dateTime={article.date}>{dateFormat.format(new Date(article.date))}</time>
      <span aria-hidden="true">·</span>
      <span>{article.readMinutes} menit baca</span>
    </p>
  );
}

function CategoryChip({ children }: { children: string }) {
  return (
    <span className="inline-flex rounded-box bg-brand px-2.5 py-1 text-[11px] font-medium tracking-wide text-white">
      {children}
    </span>
  );
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal";

/** Kartu besar: foto kiri, teks kanan. */
export function FeaturedArticle({ article }: { article: BlogArticle }) {
  return (
    <Reveal>
      <article>
        <Link
          href={article.href}
          className={`group grid overflow-hidden rounded-box bg-panel transition-colors hover:bg-[#ececec] md:grid-cols-[1.2fr_1fr] ${focusRing}`}
        >
          <div className="relative aspect-[16/10] min-h-60 overflow-hidden bg-charcoal md:aspect-auto md:min-h-[26rem]">
            <Image
              src={article.image}
              alt={article.alt}
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
          </div>
          <div className="flex flex-col p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <CategoryChip>{article.category}</CategoryChip>
              <Meta article={article} />
            </div>
            <h3 className="mt-5 text-2xl leading-tight font-bold tracking-tight text-balance text-ink md:text-3xl">
              {article.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-pretty text-muted">{article.excerpt}</p>
            <span className="mt-auto inline-flex items-center gap-3 pt-8 text-sm font-medium text-ink">
              Baca selengkapnya
              <ArrowCircle
                size="md"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </span>
          </div>
        </Link>
      </article>
    </Reveal>
  );
}

/** Grid kartu artikel: foto atas, badan abu. */
export function ArticleGrid({ articles }: { articles: readonly BlogArticle[] }) {
  return (
    <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, index) => (
        <li key={article.title} className="min-w-0">
          <Reveal delay={(index % 3) * 0.08} className="h-full">
            <article className="h-full">
              <Link
                href={article.href}
                className={`group flex h-full flex-col overflow-hidden rounded-box bg-panel transition-colors hover:bg-[#ececec] ${focusRing}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-brand">{article.category}</p>
                  <h3 className="mt-2 text-lg leading-snug font-semibold tracking-tight text-balance text-ink">
                    {article.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <Meta article={article} />
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                      Baca
                      <ArrowCircle className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
