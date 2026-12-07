import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  dark: "bg-charcoal text-white hover:bg-black focus-visible:outline-charcoal",
  light: "bg-white text-brand hover:bg-white/90 focus-visible:outline-white",
  brand: "bg-brand text-white hover:bg-brand-dark focus-visible:outline-brand",
  outline:
    "border border-white/70 text-white hover:bg-white hover:text-brand focus-visible:outline-white",
};

const sizes = {
  sm: "min-h-10 px-5 text-xs",
  md: "min-h-12 px-7 text-sm",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  size?: keyof typeof sizes;
  className?: string;
};

/** Tombol kotak bersudut kecil, seperti pada desain acuan. */
export function ButtonLink({
  href,
  children,
  variant = "dark",
  size = "md",
  className = "",
}: ButtonLinkProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-box text-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${sizes[size]} ${styles[variant]} ${className}`;

  if (/^(tel|mailto):/.test(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  if (!href.startsWith("/")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
