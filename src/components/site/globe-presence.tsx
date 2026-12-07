import { useId } from "react";
import { Reveal } from "@/components/landing/reveal";
import { Container } from "@/components/ui/container";
import { locations, presence } from "@/content/home";
import { GlobeLazy } from "./globe-lazy";

export function GlobePresence() {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="relative isolate overflow-hidden bg-charcoal pt-16 text-white md:pt-24"
    >
      <Container className="text-center">
        <Reveal>
          <h2
            id={headingId}
            className="mx-auto max-w-2xl text-3xl leading-tight font-bold tracking-tight text-balance md:text-5xl"
          >
            {presence.lead} <span className="text-brand">{presence.value}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70">
            Jaringan rumah sakit, maskapai, dan tim medis kami tersebar di Asia
            Tenggara hingga Asia Timur dan Australia, siap 24 jam.
          </p>
        </Reveal>
      </Container>

      <div className="relative left-1/2 mt-12 aspect-[100/45] w-[min(150vw,58rem)] -translate-x-1/2 overflow-hidden">
        <GlobeLazy />
        <ul role="list" aria-label="Lokasi layanan" className="sr-only">
          {locations.map((location) => (
            <li key={location.name}>{location.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
