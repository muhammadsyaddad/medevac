import Link from "next/link";
import { useId, type ReactNode } from "react";
import { Reveal } from "@/components/landing/reveal";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { Container } from "@/components/ui/container";
import { Swirl } from "@/components/ui/swirl";

type RedBandProps = {
  title: ReactNode;
  intro?: ReactNode;
  links?: readonly { label: string; href: string }[];
  children?: ReactNode;
};

/** Pita merah lebar: judul putih besar + tautan bergaris bawah dengan panah bulat. */
export function RedBand({ title, intro, links, children }: RedBandProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate overflow-hidden bg-brand py-16 text-white md:py-24"
    >
      <Swirl className="-z-10" />
      <Container>
        <Reveal>
          <h2
            id={headingId}
            className="max-w-xl text-4xl leading-[1.1] font-bold tracking-tight text-balance md:text-6xl"
          >
            {title}
          </h2>
          {intro ? (
            <div className="mt-4 max-w-xl text-sm leading-relaxed text-white/85">{intro}</div>
          ) : null}
        </Reveal>
        {links ? (
          <ul
            role="list"
            className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {links.map((link, index) => (
              <li key={link.href} className={index % 2 ? "lg:translate-y-14" : ""}>
                <Reveal delay={index * 0.08}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-4 border-b-2 border-white/40 pb-3 font-display text-lg font-semibold transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {link.label}
                    <ArrowCircle
                      variant="outline"
                      size="md"
                      className="size-7! transition-colors group-hover:bg-white group-hover:text-brand"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : null}
        {children ? <div className="mt-10">{children}</div> : null}
      </Container>
      {links ? <div className="h-0 lg:h-14" /> : null}
    </section>
  );
}
