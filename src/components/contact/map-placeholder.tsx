import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icons";
import { site } from "@/lib/site";

/** Blok peta tiruan: grid garis di atas charcoal, pin merah, dan kartu alamat. */
export function MapPlaceholder() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  return (
    <section aria-labelledby="kantor-heading" className="pb-16 md:pb-24">
      <Container>
        <div className="relative isolate grid min-h-[22rem] overflow-hidden rounded-box bg-charcoal text-white md:min-h-[28rem]">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(rgb(255_255_255/0.08)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:48px_48px]"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 800 400"
            preserveAspectRatio="none"
            className="absolute inset-0 -z-10 size-full stroke-white/15"
            fill="none"
          >
            <path d="M0 260 C200 220 320 300 520 240 S760 160 800 180" strokeWidth="10" />
            <path d="M380 0 C400 120 360 240 420 400" strokeWidth="6" />
            <path d="M0 120 L800 150" strokeWidth="3" />
          </svg>
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full md:left-[60%]">
            <span className="absolute -bottom-2 left-1/2 size-10 -translate-x-1/2 rounded-full bg-brand/40 motion-safe:animate-ping" />
            <span className="relative grid size-14 place-items-center rounded-full bg-brand shadow-[0_12px_30px_-6px_rgb(229_57_43/0.7)]">
              <Icon name="pin" className="size-7" />
            </span>
          </div>
          <div className="relative self-end p-5 md:p-8">
            <div className="max-w-sm rounded-box bg-white p-6 text-ink shadow-card">
              <p className="text-xs font-medium text-brand">Kantor Pusat</p>
              <h2 id="kantor-heading" className="mt-1 text-xl font-bold tracking-tight">
                {site.name} Jakarta
              </h2>
              <address className="mt-2 text-sm leading-relaxed text-muted not-italic">
                {site.address}
              </address>
              <ButtonLink href={mapsUrl} size="sm" className="mt-5">
                Buka di Peta
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
