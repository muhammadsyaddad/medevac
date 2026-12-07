export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-5 shrink-0 place-items-center rounded-full bg-charcoal text-white ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        className="size-3 fill-none stroke-current stroke-[3]"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 10.5l3.5 3.5 7.5-8" />
      </svg>
    </span>
  );
}
