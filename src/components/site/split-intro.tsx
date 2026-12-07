import Image from "next/image";
import { useId, type ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";
import { Container } from "@/components/ui/container";

type SplitIntroProps = {
  title: ReactNode;
  children: ReactNode;
  action?: ReactNode;
  image: string;
  alt: string;
  /** Foto kecil kanan-bawah. */
  smallImage?: string;
  smallAlt?: string;
  position?: string;
  /** Konten setelah blok, mis. <StatsRow />. */
  after?: ReactNode;
};

/** Foto tinggi kiri, teks kanan, foto kecil di pojok kanan bawah. */
export function SplitIntro({
  title,
  children,
  action,
  image,
  alt,
  smallImage,
  smallAlt = "",
  position = "object-center",
  after,
}: SplitIntroProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="py-16 md:py-24">
      <Container>
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-box bg-panel md:aspect-auto md:min-h-[30rem]">
            <Image src={image} alt={alt} fill sizes="(min-width: 768px) 40vw, 100vw" className={`object-cover ${position}`} />
          </Reveal>
          <div className="flex flex-col">
            <Reveal delay={0.1}>
              <h2
                id={headingId}
                className="max-w-xl text-3xl leading-tight font-bold tracking-tight text-balance text-ink md:text-[2.75rem]"
              >
                {title}
              </h2>
              <div className="mt-4 max-w-md space-y-3 text-sm leading-relaxed text-muted">{children}</div>
              {action ? <div className="mt-6">{action}</div> : null}
            </Reveal>
            {smallImage ? (
              <Reveal
                delay={0.2}
                className="relative mt-10 ml-auto aspect-[4/3] w-1/2 max-w-xs overflow-hidden rounded-box bg-panel md:mt-auto"
              >
                <Image src={smallImage} alt={smallAlt} fill sizes="320px" className="object-cover" />
              </Reveal>
            ) : null}
          </div>
        </div>
        {after ? <div className="mt-12 md:mt-16">{after}</div> : null}
      </Container>
    </section>
  );
}
