type ArrowCircleProps = {
  variant?: "lime" | "outline" | "white" | "muted";
  direction?: "right" | "left";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const variants = {
  lime: "bg-lime text-charcoal",
  outline: "border border-current text-current",
  white: "bg-white text-brand",
  muted: "bg-panel text-charcoal",
};

const sizes = { sm: "size-5", md: "size-9", lg: "size-12" };

/** Bulatan berisi panah, aksen khas desain. Dekoratif: beri label di elemen induk. */
export function ArrowCircle({
  variant = "lime",
  direction = "right",
  size = "sm",
  className = "",
}: ArrowCircleProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-full ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        className={`size-[55%] fill-none stroke-current stroke-[2.25] ${direction === "left" ? "rotate-180" : ""}`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 5l5 5-5 5" />
      </svg>
    </span>
  );
}
