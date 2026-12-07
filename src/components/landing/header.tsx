"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/site/button-link";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { chatHref, nav, site } from "@/lib/site";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal";

const iconButton = `grid size-10 place-items-center rounded-box text-white/90 transition-colors hover:text-white ${focusRing}`;

export function Header() {
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const isCurrent = (href: string) => (pathname === href ? ("page" as const) : undefined);
  const tel = `tel:${site.hotline.replace(/[^\d+]/g, "")}`;

  return (
    <header
      ref={headerRef}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
      className="sticky top-0 z-50 bg-charcoal text-white"
    >
      <div className="mx-auto grid h-20 max-w-7xl md:h-22 grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 md:px-8">
        <div className="flex items-center gap-3">
          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen(!open)}
            className={`-ml-2 ${iconButton}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="size-6 fill-none stroke-current stroke-[1.6]"
              strokeLinecap="round"
            >
              <path d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h10M3 14h14"} />
            </svg>
          </button>
        </div>

        <Link
          href="/"
          aria-label={`${site.name}, ke Beranda`}
          className={`block rounded-sm ${focusRing}`}
        >
          <Logo tone="onDark" title="" className="h-15 w-auto md:h-[4.5rem]" />
        </Link>

        <div className="flex items-center justify-end gap-3">
          <a
            href={tel}
            className={`hidden rounded-sm text-xs font-medium whitespace-nowrap text-white/90 hover:text-white sm:block ${focusRing}`}
          >
            {site.hotline}
          </a>
          <a href={tel} aria-label={`Telepon hotline ${site.hotline}`} className={`-mr-2 ${iconButton}`}>
            <Icon name="phone" className="size-5" />
          </a>
        </div>
      </div>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-charcoal shadow-2xl"
      >
        <nav aria-label="Utama" className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href)}
                  onClick={() => setOpen(false)}
                  className={`group flex items-center justify-between gap-4 border-b border-white/15 pb-3 font-display text-2xl font-semibold transition-colors hover:border-lime aria-[current=page]:text-lime ${focusRing}`}
                >
                  {item.label}
                  <ArrowCircle
                    variant="outline"
                    className="size-7! text-white/60 transition-colors group-hover:border-lime group-hover:text-lime"
                  />
                </Link>
                {item.children ? (
                  <ul className="mt-3 space-y-1">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={isCurrent(child.href)}
                          onClick={() => setOpen(false)}
                          className={`inline-block rounded-sm py-1 text-sm text-white/60 transition-colors hover:text-white aria-[current=page]:text-lime ${focusRing}`}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
            <ButtonLink href={chatHref} variant="brand">
              {site.ctaLabel}
            </ButtonLink>
            <p className="text-xs text-white/60">
              Hotline 24 jam · {site.hotline} · {site.email}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
