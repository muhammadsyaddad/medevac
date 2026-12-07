import Link from "next/link";
import { Reveal } from "@/components/landing/reveal";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { IconTile, type IconName } from "@/components/ui/icons";

export type FeatureCard = {
  title: string;
  text?: string;
  href?: string;
  icon: IconName;
  linkLabel?: string;
};

/** Grid kartu abu: judul kiri atas, ilustrasi kanan, "Selengkapnya" + bulat lime. */
export function FeatureCards({
  items,
  columns = 2,
}: {
  items: readonly FeatureCard[];
  columns?: 2 | 3;
}) {
  return (
    <ul
      role="list"
      className={`grid gap-4 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}
    >
      {items.map((item, index) => {
        const body = (
          <>
            <div className="flex items-start justify-between gap-4">
              <h3 className="max-w-[14rem] text-lg leading-snug font-semibold tracking-tight text-ink md:text-xl">
                {item.title}
              </h3>
            </div>
            {item.text ? (
              <p className="mt-3 max-w-[15rem] text-xs leading-relaxed text-muted md:text-sm">
                {item.text}
              </p>
            ) : null}
            <div className="mt-auto flex items-end justify-between gap-4 pt-8">
              {item.href ? (
                <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                  {item.linkLabel ?? "Selengkapnya"}
                  <ArrowCircle className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </span>
              ) : (
                <span />
              )}
              <IconTile
                name={item.icon}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3 motion-reduce:transition-none"
              />
            </div>
          </>
        );
        const cardClass =
          "group flex h-full min-h-60 flex-col rounded-box bg-panel p-6 md:p-8";
        return (
          <li key={item.title} className="min-w-0">
            <Reveal delay={index * 0.08} className="h-full">
              {item.href ? (
                <Link
                  href={item.href}
                  className={`${cardClass} transition-colors hover:bg-[#ececec] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal`}
                >
                  {body}
                </Link>
              ) : (
                <div className={cardClass}>{body}</div>
              )}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
