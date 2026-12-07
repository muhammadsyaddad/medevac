import type { ReactNode } from "react";

/**
 * Label kecil vertikal merah dengan garis tipis di kiri konten,
 * seperti "Logistic Services" pada desain acuan.
 */
export function Eyebrow({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative pl-8 md:pl-14 ${className}`}>
      <div aria-hidden="true" className="absolute inset-y-0 left-0 flex gap-1.5 md:left-2">
        <span
          className="h-fit rotate-180 text-[10px] font-medium tracking-wide whitespace-nowrap text-brand [writing-mode:vertical-rl]"
        >
          {label}
        </span>
        <span className="w-px bg-brand/60" />
      </div>
      {children}
    </div>
  );
}
