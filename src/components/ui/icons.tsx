/** Ikon garis sederhana. Semua dekoratif (aria-hidden). */
const paths = {
  plane:
    "M21 15.5l-8-5V5a1.5 1.5 0 00-3 0v5.5l-8 5V18l8-2.5V20l-2 1.5V23l3.5-1 3.5 1v-1.5L13 20v-4.5l8 2.5z",
  ambulance:
    "M2 7h11v9H2zM13 10h4l3 3v3h-7zM5.5 18.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM16.5 18.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM7.5 9.5v4M5.5 11.5h4",
  stretcher: "M3 13h18M5 13v4M19 13v4M6 10h9a2 2 0 012 2v1M6 10a2 2 0 110-.01M4 19a1 1 0 100-.01M20 19a1 1 0 100-.01",
  escort:
    "M9 7a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM5 21v-6a4 4 0 018 0v6M17 8v6M14 11h6",
  shield: "M12 2l8 3.5v6c0 5-3.5 8.5-8 10.5-4.5-2-8-5.5-8-10.5v-6zM8.5 12l2.5 2.5 4.5-5",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  phone:
    "M5 3h3.5l1.5 5-2.2 1.3a11 11 0 006 6L15 13l5 1.5V18a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z",
  heart: "M12 20s-8-4.8-8-10.2A4.6 4.6 0 0112 7a4.6 4.6 0 018 2.8C20 15.2 12 20 12 20zM6.5 12h3l1.5-2.5 2 4 1.5-1.5h3",
  hospital: "M4 21V5h16v16M2 21h20M10 21v-4h4v4M12 8v5M9.5 10.5h5",
  doc: "M6 2h9l4 4v16H6zM14 2v5h5M9 12h7M9 16h7",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  chat: "M4 4h16v12H8l-4 4z M8 9h8M8 12h5",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className = "size-6",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`fill-none stroke-current stroke-[1.6] ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

/** Ilustrasi ikon "3D" untuk kartu: kotak gradasi merah dengan bayangan. */
export function IconTile({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative grid size-20 place-items-center rounded-2xl bg-linear-to-br from-[#ff7a5c] via-brand to-brand-dark text-white shadow-[0_18px_30px_-10px_rgb(229_57_43/0.55),inset_0_2px_0_rgb(255_255_255/0.35)] md:size-24 ${className}`}
    >
      <span className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-full bg-lime shadow-md">
        <span className="size-2 rounded-full bg-charcoal" />
      </span>
      <Icon name={name} className="size-10 md:size-12" />
    </span>
  );
}
