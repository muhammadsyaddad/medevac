import type { ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";
import { Container } from "@/components/ui/container";
import { Swirl } from "@/components/ui/swirl";
import { chatHref, site } from "@/lib/site";
import { ButtonLink } from "./button-link";

type CtaBannerProps = { title: string; text: string; children?: ReactNode };

/** Kartu ajakan merah dengan dua tombol. */
export function CtaBanner({ title, text, children }: CtaBannerProps) {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-box bg-brand px-6 py-12 text-white md:px-14 md:py-16">
            <Swirl className="-z-10" />
            <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
              <div>
                <h2 className="max-w-xl text-3xl leading-tight font-bold tracking-tight text-balance md:text-5xl">
                  {title}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85">{text}</p>
                {children ? <div className="mt-4 text-sm text-white">{children}</div> : null}
              </div>
              <div className="grid gap-3 sm:grid-cols-2 md:w-64 md:grid-cols-1 md:justify-self-end">
                <ButtonLink href={chatHref} variant="light">
                  {site.ctaLabel}
                </ButtonLink>
                <ButtonLink href={`tel:${site.hotline.replace(/[^\d+]/g, "")}`} variant="dark">
                  {site.hotline}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
