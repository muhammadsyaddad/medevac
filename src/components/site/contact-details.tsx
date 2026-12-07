import { Icon, type IconName } from "@/components/ui/icons";
import { isPlaceholder, site } from "@/lib/site";

type Row = { label: string; value: string; scheme: "tel:" | "mailto:" | ""; icon: IconName; note?: string };

const rows: readonly Row[] = [
  {
    label: "Hotline darurat 24 jam",
    value: site.hotline,
    scheme: "tel:",
    icon: "phone",
    note: "Telepon & WhatsApp, dijawab tim medis",
  },
  { label: "Telepon kantor", value: site.phone, scheme: "tel:", icon: "chat" },
  { label: "Email", value: site.email, scheme: "mailto:", icon: "mail" },
  { label: "Alamat kantor", value: site.address, scheme: "", icon: "pin" },
];

/** Kartu abu berisi kontak. Penanda seperti [HOTLINE] tampil sebagai teks biasa, bukan tautan. */
export function ContactDetails({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {rows.map(({ label, value, scheme, icon, note }, index) => {
        const href = scheme === "tel:" ? value.replace(/[^\d+]/g, "") : value;
        return (
          <div
            key={label}
            className={`flex flex-col gap-4 rounded-box bg-panel p-5 md:p-6 ${index === 0 || index === rows.length - 1 ? "sm:col-span-2" : ""}`}
          >
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center rounded-box bg-brand text-white"
            >
              <Icon name={icon} className="size-5" />
            </span>
            <div>
              <dt className="text-xs text-muted">{label}</dt>
              <dd
                className={`mt-1 font-display font-bold tracking-tight wrap-anywhere text-ink ${
                  index === 0 ? "text-2xl md:text-3xl" : "text-base"
                }`}
              >
                {scheme && !isPlaceholder(value) ? (
                  <a
                    href={`${scheme}${href}`}
                    className="rounded-box underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
              {note ? <dd className="mt-1 text-xs text-muted">{note}</dd> : null}
            </div>
          </div>
        );
      })}
    </dl>
  );
}
