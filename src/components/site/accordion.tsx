export type QuestionAnswer = { question: string; answer: string };

/** Baris abu yang bisa dibuka; ikon plus berubah jadi minus di bulatan lime saat terbuka. */
export function Accordion({
  items,
  className = "",
}: {
  items: readonly QuestionAnswer[];
  className?: string;
}) {
  return (
    <div className={`grid gap-3 ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="group rounded-box bg-panel open:bg-[#ececec]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-box px-5 py-4 text-sm font-semibold tracking-tight text-ink transition-colors hover:bg-[#ececec] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal md:px-6 md:py-5 md:text-base [&::-webkit-details-marker]:hidden">
            <span className="font-display">{item.question}</span>
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-charcoal transition-colors group-open:bg-lime motion-reduce:transition-none"
            >
              <svg
                viewBox="0 0 20 20"
                className="size-3.5 fill-none stroke-current stroke-[2.25]"
                strokeLinecap="round"
              >
                <path d="M4 10h12" />
                <path
                  d="M10 4v12"
                  className="origin-center transition-transform group-open:scale-y-0 motion-reduce:transition-none"
                />
              </svg>
            </span>
          </summary>
          <p className="max-w-2xl px-5 pb-5 text-xs leading-relaxed text-pretty text-muted md:px-6 md:pb-6 md:text-sm">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
