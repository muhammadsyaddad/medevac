"use client";

import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { nav, site } from "@/lib/site";

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal";

// Same curve as the menu's open animation, so hover feels part of the same motion.
const smooth = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

const iconButton = `grid size-12 place-items-center rounded-box text-white/90 transition-colors hover:text-white ${focusRing}`;

const ease = [0.22, 1, 0.36, 1] as const;
// Mirror of `ease`, so closing feels like opening played in reverse.
const easeIn = [0.64, 0, 0.78, 0] as const;

const listVariants: Variants = {
  hide: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
};

const itemVariants: Variants = {
  hide: { opacity: 0, y: 16, transition: { duration: 0.45, ease: easeIn } },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease },
  },
};

const subListVariants: Variants = {
  hide: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
};

const childVariants: Variants = {
  hide: { opacity: 0, y: 8, transition: { duration: 0.35, ease: easeIn } },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
};

const iconTransition = { duration: 0.3, ease };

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
      <div className="mx-auto grid h-24 max-w-7xl md:h-28 grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 md:px-8">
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
              className="size-8 fill-none stroke-current stroke-[1.6]"
              strokeLinecap="round"
            >
              <motion.line
                initial={false}
                animate={open ? { x1: 5, y1: 5, x2: 15, y2: 15 } : { x1: 3, y1: 6, x2: 17, y2: 6 }}
                transition={iconTransition}
              />
              <motion.line
                x1={3}
                y1={10}
                x2={13}
                y2={10}
                initial={false}
                animate={{ opacity: open ? 0 : 1 }}
                transition={iconTransition}
              />
              <motion.line
                initial={false}
                animate={open ? { x1: 5, y1: 15, x2: 15, y2: 5 } : { x1: 3, y1: 14, x2: 17, y2: 14 }}
                transition={iconTransition}
              />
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
            className={`hidden rounded-sm text-sm font-medium whitespace-nowrap md:text-base text-white/90 hover:text-white sm:block ${focusRing}`}
          >
            {site.hotline}
          </a>
          <a href={tel} aria-label={`Telepon hotline ${site.hotline}`} className={`-mr-2 ${iconButton}`}>
            <Icon name="phone" className="size-7" />
          </a>
        </div>
      </div>

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {open ? (
            <motion.div
              key="menu"
              id={panelId}
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{
                  opacity: 0,
                  clipPath: "inset(0 0 100% 0)",
                  transition: { duration: 0.5, ease: easeIn, delay: 0.25 },
                }}
              transition={{ duration: 0.5, ease }}
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-6rem)] md:max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-charcoal shadow-2xl"
            >
              <nav aria-label="Utama" className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
                <motion.ul
                  variants={listVariants}
                  initial="hide"
                  animate="show"
                  exit="hide"
                  className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {nav.map((item) => (
                    <motion.li key={item.href} variants={itemVariants}>
                      <Link
                        href={item.href}
                        aria-current={isCurrent(item.href)}
                        onClick={() => setOpen(false)}
                        className={`group relative flex items-center justify-between gap-4 border-b border-white/15 pb-3 font-display text-2xl font-semibold transition-colors ${smooth} hover:text-lime aria-[current=page]:text-lime ${focusRing}`}
                      >
                        <span
                          className={`transition-transform ${smooth} motion-safe:group-hover:translate-x-2 motion-safe:group-focus-visible:translate-x-2`}
                        >
                          {item.label}
                        </span>
                        <ArrowCircle
                          variant="outline"
                          className={`size-7! text-white/60 transition-[translate,rotate,color,background-color,border-color] ${smooth} group-hover:border-lime group-hover:bg-lime group-hover:text-charcoal group-focus-visible:border-lime group-focus-visible:bg-lime group-focus-visible:text-charcoal motion-safe:group-hover:-rotate-45 motion-safe:group-focus-visible:-rotate-45`}
                        />
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-lime transition-transform ${smooth} group-hover:scale-x-100 group-focus-visible:scale-x-100`}
                        />
                      </Link>
                      {item.children ? (
                        <motion.ul variants={subListVariants} className="mt-3 space-y-1">
                          {item.children.map((child) => (
                            <motion.li key={child.href} variants={childVariants}>
                              <Link
                                href={child.href}
                                aria-current={isCurrent(child.href)}
                                onClick={() => setOpen(false)}
                                className={`inline-block rounded-sm py-1 text-sm text-white/60 transition-[color,translate] ${smooth} hover:text-white motion-safe:hover:translate-x-1.5 aria-[current=page]:text-lime ${focusRing}`}
                              >
                                {child.label}
                              </Link>
                            </motion.li>
                          ))}
                        </motion.ul>
                      ) : null}
                    </motion.li>
                  ))}
                </motion.ul>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </MotionConfig>
    </header>
  );
}
