import Image from "next/image";
import { useId, type ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { CheckList } from "./check-list";
import { QuoteBox } from "./quote-box";

type WhyUsProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  points?: readonly string[];
  quote?: ReactNode;
  image: string;
  alt: string;
  position?: string;
  /** Foto di kiri, teks di kanan. */
  reverse?: boolean;
  children?: ReactNode;
};

/** Split: judul, paragraf, centang, kotak kutipan lime + foto besar di sisi lain. */
export function WhyUs({
  eyebrow,
  title,
  intro,
  points,
  quote,
  image,
  alt,
  position = "object-center",
  reverse = false,
  children,
}: WhyUsProps) {
  const headingId = useId();
  const text = (
    <Reveal>
      <h2
        id={headingId}
        className="max-w-lg text-3xl leading-tight font-bold tracking-tight text-balance text-ink md:text-[2.75rem]"
      >
        {title}
      </h2>
      {intro ? (
        <div className="mt-4 max-w-md space-y-3 text-sm leading-relaxed text-muted">{intro}</div>
      ) : null}
      {points ? (
        <div className="mt-6">
          <CheckList items={points} />
        </div>
      ) : null}
      {quote ? <QuoteBox className="mt-6 max-w-md">{quote}</QuoteBox> : null}
      {children ? <div className="mt-6">{children}</div> : null}
    </Reveal>
  );
  return (
    <section aria-labelledby={headingId} className="py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className={reverse ? "md:order-2" : ""}>
            {eyebrow ? <Eyebrow label={eyebrow}>{text}</Eyebrow> : text}
          </div>
          <Reveal delay={0.1} className={reverse ? "md:order-1" : ""}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-box bg-panel md:aspect-[5/6]">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className={`object-cover ${position}`}
              />
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-brand" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
