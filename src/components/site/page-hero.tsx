import Image from "next/image";
import type { ReactNode } from "react";
import { AmbulanceIllustration } from "@/components/ui/ambulance-illustration";
import { Container } from "@/components/ui/container";
import { Swirl } from "@/components/ui/swirl";

type PageHeroProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Label kecil di atas judul, mis. nama halaman induk. */
  kicker?: string;
  /** Foto lebar yang menumpuk di tepi bawah hero merah. */
  image?: string;
  alt?: string;
  position?: string;
  /** Hero Beranda: tinggi layar, pesawat cutout di bawah, indikator scroll. */
  large?: boolean;
  children?: ReactNode;
};

export function PageHero({
  title,
  subtitle,
  kicker,
  image,
  alt = "",
  position = "object-center",
  large = false,
  children,
}: PageHeroProps) {
  return (
    <>
      <section
        className={`relative isolate overflow-hidden bg-brand text-white ${
          large
            ? "min-h-[max(38rem,min(calc(100svh-5.5rem),52rem))]"
            : image
              ? "pb-40 md:pb-56"
              : "pb-16 md:pb-24"
        }`}
      >
        <Swirl className="-z-10" />
        <Container className="flex flex-col items-center pt-16 text-center md:pt-24">
          {kicker ? (
            <p className="mb-4 rounded-box bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-white/90">
              {kicker}
            </p>
          ) : null}
          <h1
            className={`max-w-4xl leading-[1.05] font-bold tracking-tight text-balance ${
              large
                ? "text-[clamp(2.5rem,7vw,5rem)]"
                : "text-[clamp(2.25rem,5.5vw,4rem)]"
            }`}
          >
            {title}
          </h1>
          {subtitle ? (
            <div className="mt-5 max-w-2xl text-sm leading-relaxed text-balance text-white/85 md:text-base">
              {subtitle}
            </div>
          ) : null}
          {children ? (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {children}
            </div>
          ) : null}
        </Container>

        {large ? (
          <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center px-4">
            <AmbulanceIllustration className="ambulance-drive-in h-auto w-[min(92vw,760px)] drop-shadow-[0_30px_30px_rgb(0_0_0/0.25)]" />
          </div>
        ) : null}
      </section>

      {image ? (
        <Container className="relative z-10 -mt-32 md:-mt-48">
          <div className="relative aspect-[16/7] min-h-56 overflow-hidden rounded-box bg-charcoal shadow-card">
            <Image
              src={image}
              alt={alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1280px) 1216px, 100vw"
              className={`object-cover ${position}`}
            />
          </div>
        </Container>
      ) : null}
      {large ? <div id="konten" /> : null}
    </>
  );
}
