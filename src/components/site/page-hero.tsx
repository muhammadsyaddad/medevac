import Image from "next/image";
import type { ReactNode } from "react";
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
  /** Hero Beranda: tinggi layar, `image` jadi foto latar penuh. */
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
            ? "flex min-h-[max(32rem,calc(100svh-6rem))] items-center bg-charcoal md:min-h-[max(36rem,calc(100svh-7rem))]"
            : image
              ? "pb-40 md:pb-56"
              : "pb-16 md:pb-24"
        }`}
      >
        {large ? (
          <>
            <Image
              src={image ?? "/images/ground-ambulance.jpg"}
              alt={alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className={`-z-20 object-cover ${position}`}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/45 to-black/70" />
          </>
        ) : (
          <Swirl className="-z-10" />
        )}
        <Container
          className={`flex flex-col items-center text-center ${
            large ? "py-16" : "pt-16 md:pt-24"
          }`}
        >
          {kicker ? (
            <p className="mb-4 rounded-box bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-white/90">
              {kicker}
            </p>
          ) : null}
          <h1
            className={`leading-[1.05] font-bold tracking-tight text-balance ${
              large
                ? "max-w-5xl text-[clamp(3rem,8vw,7rem)]"
                : "max-w-4xl text-[clamp(2.25rem,5.5vw,4rem)]"
            }`}
          >
            {title}
          </h1>
          {subtitle ? (
            <div
              className={`leading-relaxed text-balance text-white/85 ${
                large
                  ? "mt-6 max-w-3xl text-base md:text-xl"
                  : "mt-5 max-w-2xl text-sm md:text-base"
              }`}
            >
              {subtitle}
            </div>
          ) : null}
          {children ? (
            <div
              className={`flex flex-wrap items-center justify-center gap-3 ${
                large ? "mt-10" : "mt-8"
              }`}
            >
              {children}
            </div>
          ) : null}
        </Container>
      </section>

      {image && !large ? (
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
