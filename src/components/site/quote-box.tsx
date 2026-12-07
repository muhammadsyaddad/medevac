import type { ReactNode } from "react";

/** Kotak abu dengan garis kiri lime. */
export function QuoteBox({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-r-box border-l-4 border-lime bg-panel px-5 py-4 text-xs leading-relaxed text-ink/80 md:text-sm ${className}`}
    >
      {children}
    </div>
  );
}
