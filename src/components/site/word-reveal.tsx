"use client";

import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Container } from "@/components/ui/container";

export type StatementPart = string | { image: string };

type Token = { kind: "word"; text: string } | { kind: "image"; image: string };

function tokenize(parts: readonly StatementPart[]): Token[] {
  return parts.flatMap<Token>((part) =>
    typeof part === "string"
      ? part
          .split(/\s+/)
          .filter(Boolean)
          .map((text) => ({ kind: "word", text }))
      : [{ kind: "image", image: part.image }],
  );
}

function Word({
  token,
  progress,
  range,
}: {
  token: Token;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  if (token.kind === "image") {
    return (
      <motion.span
        style={{ opacity }}
        className="relative mx-1 inline-block h-[0.8em] w-[1.9em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline"
      >
        <Image src={token.image} alt="" fill sizes="96px" className="object-cover" />
      </motion.span>
    );
  }
  return (
    <motion.span style={{ opacity }} className="inline">
      {token.text}{" "}
    </motion.span>
  );
}

/** Kalimat besar yang menebal kata demi kata saat digulir, dengan foto pil di sela kata. */
export function WordReveal({ parts }: { parts: readonly StatementPart[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const tokens = tokenize(parts);
  const label = parts.filter((part) => typeof part === "string").join(" ");

  return (
    <section className="py-16 md:py-24">
      <Container>
        <MotionConfig reducedMotion="user">
          <p
            ref={ref}
            className="max-w-4xl font-display text-[clamp(1.6rem,3.6vw,2.75rem)] leading-[1.3] font-semibold tracking-tight text-ink md:pl-14"
          >
            <span className="sr-only">{label}</span>
            <span aria-hidden="true">
              {tokens.map((token, index) => {
                const start = index / tokens.length;
                return reduce ? (
                  token.kind === "word" ? (
                    <span key={index}>{token.text} </span>
                  ) : null
                ) : (
                  <Word
                    key={index}
                    token={token}
                    progress={scrollYProgress}
                    range={[start, start + 1 / tokens.length]}
                  />
                );
              })}
            </span>
          </p>
        </MotionConfig>
      </Container>
    </section>
  );
}
