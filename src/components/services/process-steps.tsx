import { Reveal } from "@/components/landing/reveal";
import type { ServiceStep } from "@/content/service-pages";

/** Kartu abu bernomor dengan lencana angka lime, dihubungkan garis tipis. */
export function ProcessSteps({ steps }: { steps: readonly ServiceStep[] }) {
  return (
    <ol role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="min-w-0">
          <Reveal delay={index * 0.08} className="h-full">
            <div className="relative flex h-full flex-col rounded-box bg-panel p-6 md:p-7">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-lime font-display text-base font-bold text-charcoal"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < steps.length - 1 ? (
                  <span aria-hidden="true" className="h-px flex-1 bg-charcoal/15" />
                ) : null}
              </div>
              <h3 className="mt-6 text-lg leading-snug font-semibold tracking-tight text-ink">
                <span className="sr-only">Langkah {index + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted md:text-sm">{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
