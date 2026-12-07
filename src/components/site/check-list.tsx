import { CheckIcon } from "@/components/ui/check-icon";

/** Daftar centang. `grid` untuk daftar panjang dalam kartu abu. */
export function CheckList({
  items,
  variant = "plain",
}: {
  items: readonly string[];
  variant?: "plain" | "grid";
}) {
  if (variant === "grid") {
    return (
      <ul role="list" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 rounded-box bg-panel px-5 py-4 text-sm font-medium text-ink"
          >
            <CheckIcon className="mt-0.5" />
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul role="list" className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 text-sm font-medium text-ink">
          <CheckIcon />
          {item}
        </li>
      ))}
    </ul>
  );
}
