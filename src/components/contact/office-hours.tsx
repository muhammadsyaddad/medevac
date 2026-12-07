import { Icon } from "@/components/ui/icons";

// MOCK: jam operasional contoh.
const hours = [
  { day: "Hotline medis", time: "24 jam, setiap hari" },
  { day: "Senin – Jumat", time: "08.00 – 18.00 WIB" },
  { day: "Sabtu", time: "09.00 – 14.00 WIB" },
  { day: "Minggu & libur", time: "Hotline saja" },
] as const;

export function OfficeHours() {
  return (
    <div className="rounded-box bg-charcoal p-5 text-white md:p-6">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-11 place-items-center rounded-box bg-lime text-charcoal">
          <Icon name="clock" className="size-5" />
        </span>
        <h3 className="text-base font-bold tracking-tight">Jam Operasional Kantor</h3>
      </div>
      <dl className="mt-5 divide-y divide-white/10 text-xs md:text-sm">
        {hours.map((row) => (
          <div key={row.day} className="flex justify-between gap-4 py-2.5">
            <dt className="text-white/70">{row.day}</dt>
            <dd className="font-medium">{row.time}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
