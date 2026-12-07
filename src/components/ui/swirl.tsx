/** Motif garis lengkung putih transparan di latar merah. */
export function Swirl({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    >
      <path
        d="M-60 420 C 180 300, 300 120, 520 180 S 760 520, 980 420 S 1180 120, 1300 200"
        className="fill-none stroke-white/10"
        strokeWidth="70"
        strokeLinecap="round"
      />
      <path
        d="M300 700 C 380 520, 560 460, 640 300 S 600 40, 760 -40"
        className="fill-none stroke-white/[0.07]"
        strokeWidth="56"
        strokeLinecap="round"
      />
    </svg>
  );
}
