import { useId } from "react";
import { Reveal } from "@/components/landing/reveal";
import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icons";
import { Swirl } from "@/components/ui/swirl";
import type { ServicePageContent } from "@/content/service-pages";
import { chatHref } from "@/lib/site";

/** Blok mencolok: panel charcoal dengan angka besar + panel merah ajakan. */
export function LeadTimeBlock({
  leadTime,
  name,
}: {
  leadTime: ServicePageContent["leadTime"];
  name: string;
}) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="py-12 md:py-16">
      <Container>
        <Reveal>
          <div className="grid overflow-hidden rounded-box md:grid-cols-[1.6fr_1fr]">
            <div className="bg-charcoal px-6 py-12 text-white md:px-14 md:py-16">
              <h2
                id={headingId}
                className="inline-flex items-center gap-2 rounded-box bg-white/10 px-3 py-1 font-sans text-xs font-medium tracking-wide text-lime"
              >
                <Icon name="clock" className="size-4" />
                {leadTime.title}
              </h2>
              <p className="mt-6">
                <span className="block text-sm text-white/70 md:text-base">{leadTime.prefix}</span>
                <span className="mt-1 block font-display text-[clamp(3.5rem,11vw,7.5rem)] leading-none font-bold tracking-tighter text-lime">
                  {leadTime.value}
                </span>
                <span className="mt-4 block max-w-md text-sm text-white/70">{leadTime.note}</span>
              </p>
            </div>
            <div className="relative isolate flex flex-col justify-between gap-8 overflow-hidden bg-brand px-6 py-12 text-white md:px-10 md:py-16">
              <Swirl className="-z-10" />
              <p className="max-w-xs font-display text-2xl leading-tight font-bold tracking-tight text-balance">
                Jadwal {name} bisa dimulai hari ini.
              </p>
              <div>
                <p className="mb-4 max-w-xs text-sm text-white/85">
                  Koordinator medis kami siaga 24 jam untuk menghitung waktu dan biaya.
                </p>
                <ButtonLink href={chatHref} variant="light" size="sm">
                  Mulai Konsultasi
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
