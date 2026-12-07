import { useId, type ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

type SectionProps = {
  title: ReactNode;
  /** Label vertikal kecil di kiri (mis. "Layanan Kami"). */
  eyebrow?: string;
  intro?: ReactNode;
  /** Tombol/aksi di kolom kanan header. */
  action?: ReactNode;
  /** `split`: judul kiri, intro+aksi kanan. `center`: semua di tengah. */
  align?: "split" | "center";
  children?: ReactNode;
  className?: string;
};

export function Section({
  title,
  eyebrow,
  intro,
  action,
  align = "split",
  children,
  className = "",
}: SectionProps) {
  const headingId = useId();
  const heading =
    align === "center" ? (
      <div className="mx-auto max-w-3xl text-center">
        <h2
          id={headingId}
          className="text-3xl leading-tight font-bold tracking-tight text-balance text-ink md:text-[2.75rem]"
        >
          {title}
        </h2>
        {intro ? (
          <div className="mt-4 text-sm leading-relaxed text-pretty text-muted md:text-base">
            {intro}
          </div>
        ) : null}
        {action ? <div className="mt-6">{action}</div> : null}
      </div>
    ) : (
      <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-start md:gap-12">
        <h2
          id={headingId}
          className="max-w-xl text-3xl leading-tight font-bold tracking-tight text-balance text-ink md:text-[2.75rem]"
        >
          {title}
        </h2>
        {intro || action ? (
          <div className="md:pt-2">
            {intro ? (
              <div className="max-w-md text-sm leading-relaxed text-pretty text-muted">
                {intro}
              </div>
            ) : null}
            {action ? <div className="mt-5">{action}</div> : null}
          </div>
        ) : null}
      </div>
    );

  const body = (
    <>
      {heading}
      {children ? <div className="mt-10 md:mt-14">{children}</div> : null}
    </>
  );

  return (
    <section aria-labelledby={headingId} className={`py-16 md:py-24 ${className}`}>
      <Container>{eyebrow ? <Eyebrow label={eyebrow}>{body}</Eyebrow> : body}</Container>
    </section>
  );
}
