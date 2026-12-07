import { Reveal } from "@/components/landing/reveal";
import { milestones } from "./about-data";

/** Garis waktu: titik lime di atas garis, kartu abu dengan tahun merah. */
export function Milestones() {
  return (
    <ol role="list" className="relative grid gap-4 md:grid-cols-5">
      <span
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[5px] w-px bg-charcoal/15 md:top-[5px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto"
      />
      {milestones.map((item, index) => (
        <li key={item.year} className="relative pl-8 md:pt-8 md:pl-0">
          <span
            aria-hidden="true"
            className="absolute top-6 left-0 size-[11px] rounded-full bg-lime ring-4 ring-white md:top-0"
          />
          <Reveal delay={index * 0.08} className="h-full">
            <div className="h-full rounded-box bg-panel p-6">
              <p className="font-display text-3xl font-bold tracking-tight text-brand">
                {item.year}
              </p>
              <h3 className="mt-3 text-base leading-snug font-semibold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{item.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
