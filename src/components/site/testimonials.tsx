"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useId, useState } from "react";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { testimonials } from "@/content/home";

function QuoteMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true" className={`fill-brand/15 ${className}`}>
      <path d="M0 40V24C0 10 7 2 20 0l2 6C14 8 11 13 11 20h9v20zm26 0V24C26 10 33 2 46 0l2 6c-8 2-11 7-11 14h9v20z" />
    </svg>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const headingId = useId();
  const item = testimonials[index];
  const go = (step: number) =>
    setIndex((value) => (value + step + testimonials.length) % testimonials.length);

  return (
    <section aria-labelledby={headingId} className="py-16 md:py-24">
      <Container>
        <Eyebrow label="Testimoni">
          <h2 id={headingId} className="sr-only">
            Testimoni
          </h2>
          <div className="relative mx-auto max-w-3xl py-4 text-center">
            <QuoteMark className="absolute top-16 -left-2 w-12 md:-left-16 md:w-16" />
            <QuoteMark className="absolute -right-2 bottom-24 w-12 rotate-180 md:-right-16 md:w-16" />
            <MotionConfig reducedMotion="user">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  aria-live="polite"
                >
                  <div
                    aria-hidden="true"
                    className="mx-auto grid size-20 place-items-center rounded-full bg-charcoal font-display text-xl font-semibold text-white ring-4 ring-panel md:size-24"
                  >
                    {item.initials}
                  </div>
                  <blockquote className="mt-6 font-display text-lg leading-relaxed font-medium text-balance text-ink md:text-xl">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-5">
                    <span className="block text-sm font-semibold text-ink">{item.name}</span>
                    <span className="block text-xs text-muted">{item.role}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </MotionConfig>

            <div className="mt-8 flex items-center justify-center gap-10">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Testimoni sebelumnya"
                className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
              >
                <ArrowCircle variant="muted" direction="left" size="md" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    aria-label={`Testimoni ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => setIndex(i)}
                    className={`size-2 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
                      i === index ? "bg-charcoal" : "bg-black/15"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Testimoni berikutnya"
                className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
              >
                <ArrowCircle variant="lime" size="md" />
              </button>
            </div>
          </div>
        </Eyebrow>
      </Container>
    </section>
  );
}
