import { Reveal } from "@/components/landing/reveal";
import type { Stat } from "@/content/home";

export function StatsRow({
  items,
  tone = "light",
}: {
  items: readonly Stat[];
  tone?: "light" | "dark";
}) {
  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {items.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.08}>
          <div
            className={`flex h-full flex-col items-center justify-center rounded-box px-4 py-6 text-center md:py-8 ${
              tone === "dark" ? "bg-white/5" : "bg-panel"
            }`}
          >
            <dt
              className={`order-2 mt-1 text-xs ${tone === "dark" ? "text-white/60" : "text-muted"}`}
            >
              {stat.label}
            </dt>
            <dd
              className={`order-1 font-display text-3xl font-semibold tracking-tight md:text-4xl ${
                tone === "dark" ? "text-white" : "text-ink"
              }`}
            >
              {stat.value}
            </dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}
