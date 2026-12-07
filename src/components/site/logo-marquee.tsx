import { partners } from "@/content/home";

const icons = {
  cross: "M8 3h4v5h5v4h-5v5H8v-5H3V8h5z",
  shield: "M10 2l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V5z",
  wing: "M2 12c4-1 7-4 9-8 1 3 0 6-2 8h9c-3 3-8 4-16 0z",
  heart: "M10 17s-7-4.5-7-9a4 4 0 017-2.6A4 4 0 0117 8c0 4.5-7 9-7 9z",
  globe: "M10 2a8 8 0 100 16 8 8 0 000-16zm0 0c2.5 2.5 2.5 13.5 0 16M10 2c-2.5 2.5-2.5 13.5 0 16M2 10h16",
} as const;

function Row({ reverse = false }: { reverse?: boolean }) {
  const list = reverse ? [...partners].reverse() : partners;
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className={`flex w-max shrink-0 items-center gap-14 pr-14 md:gap-20 md:pr-20 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {[...list, ...list].map((partner, index) => (
          <li
            key={`${partner.name}-${index}`}
            aria-hidden={index >= list.length}
            className="flex items-center gap-2 font-display text-xl font-semibold whitespace-nowrap text-white/55"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-6 fill-current">
              <path d={icons[partner.icon]} />
            </svg>
            {partner.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Strip charcoal dua baris logo mitra yang bergerak berlawanan arah. */
export function LogoMarquee() {
  return (
    <section aria-label="Mitra kami" className="space-y-8 bg-charcoal py-10 md:py-14">
      <Row />
      <Row reverse />
    </section>
  );
}
