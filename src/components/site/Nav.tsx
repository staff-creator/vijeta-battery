"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Announcement } from "@/components/site/Announcement";
import { ChargeCable } from "@/components/site/ChargeScroll";
import { ArrowUpRight, WhatsAppIcon } from "@/components/ui/Icons";
import { homeFamilies } from "@/lib/homeProducts";
import { site } from "@/lib/site";

const powerMenus = [
  ...homeFamilies.map((family) => ({
    label: family.name,
    href: `/products/${family.slug}`,
    items: family.models.map((model) => ({
      label: model.name,
      href: `/products/${family.slug}#${model.id}`,
      meta: model.summary,
    })),
  })),
  {
    label: "Industrial cells",
    href: "/products#industry",
    items: [
      { label: "SAN 100", href: "/products/tbs-san-cell", meta: "100 Ah and up" },
      { label: "SAN 200", href: "/products/san-200", meta: "200 Ah" },
    ],
  },
];

const mobileLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Our work", href: "/our-work" },
  { label: "About", href: "/about" },
  { label: "Technology", href: "/technology" },
  { label: "Warranty", href: "/warranty" },
  { label: "Dealership", href: "/dealership" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className}>
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const primaryLinks = [
  { label: "Our work", href: "/our-work" },
  { label: "About", href: "/about" },
  { label: "Technology", href: "/technology" },
  { label: "Dealership", href: "/dealership" },
  { label: "Warranty", href: "/warranty" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

function ProductsMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const active =
    pathname.startsWith("/products") || pathname === "/chargers";

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  const show = () => {
    clear();
    timer.current = setTimeout(() => setOpen(true), 80);
  };
  const hide = () => {
    clear();
    timer.current = setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => {
    const id = window.setTimeout(() => setOpen(false), 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => clear, []);

  return (
    <div
      ref={wrapperRef}
      className="flex h-full items-center"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) hide();
      }}
    >
      <Link
        href="/products"
        aria-current={pathname === "/products" ? "page" : undefined}
        aria-expanded={open}
        onClick={() => {
          clear();
          setOpen(false);
        }}
        className={`relative flex h-full items-center gap-1.5 text-[1.0625rem] font-semibold transition-colors ${
          active ? "text-royal" : "text-ink/75 hover:text-ink"
        }`}
      >
        Products
        <Chevron className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-[3px] bg-royal transition-opacity ${active || open ? "opacity-100" : "opacity-0"}`}
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-x-0 top-full z-[60] border-y border-line bg-white shadow-[0_12px_40px_-16px_rgba(12,15,23,0.2)]"
          >
            <div className="container-x grid grid-cols-[repeat(3,minmax(0,1fr))_17rem] divide-x divide-line">
              {powerMenus.map((menu) => (
                <div key={menu.href} className="py-7 pr-6 [&:not(:first-child)]:pl-6">
                  <Link
                    href={menu.href}
                    className="eyebrow text-royal hover:underline hover:underline-offset-4"
                  >
                    {menu.label}
                  </Link>
                  <ul className="mt-4 border-t border-line">
                    {menu.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group flex items-center justify-between gap-3 border-b border-line py-2.5"
                        >
                          <span className="text-[0.9rem] font-medium text-ink group-hover:text-royal">
                            {item.label}
                          </span>
                          <span className="spec text-[0.7rem] text-ink/45">{item.meta}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={menu.href} className="link-arrow mt-4 text-[0.8rem]">
                    View all {menu.label.toLowerCase()}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
              <div className="flex flex-col gap-px bg-line py-0 pl-px">
                <Link
                  href="/products/tbs-san-cell"
                  className="group flex flex-1 flex-col justify-between bg-royal p-6 text-white transition-colors hover:bg-navy"
                >
                  <span className="eyebrow text-white/70">Best seller</span>
                  <span className="mt-6 flex items-center justify-between font-grotesk text-xl font-semibold">
                    SAN 100 cell
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  href="/chargers"
                  className="group flex flex-1 flex-col justify-between bg-card p-6 text-ink transition-colors hover:bg-navy hover:text-white"
                >
                  <span className="eyebrow text-ink/50 group-hover:text-white/60">New</span>
                  <span className="mt-6 flex items-center justify-between font-grotesk text-xl font-semibold">
                    Chargers
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  href="/products"
                  className="flex items-center justify-between bg-white px-6 py-4 text-[0.82rem] font-semibold text-ink hover:text-royal"
                >
                  All products
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const original = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setOpen(false);
      setExpanded(null);
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-white text-ink">
        <Announcement />

        <div className="relative border-b border-line">
          <div className="container-x flex h-[4.5rem] items-center justify-between gap-4 xl:h-[6rem]">
            <Logo compact />

            <nav aria-label="Primary" className="hidden h-full items-center gap-[clamp(1rem,1.5vw,1.6rem)] xl:flex">
              <ProductsMenu />
              {primaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`relative flex h-full items-center text-[1.0625rem] font-semibold transition-colors ${
                    isActive(link.href) ? "text-royal" : "text-ink/75 hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[3px] bg-royal ${isActive(link.href) ? "opacity-100" : "opacity-0"}`}
                  />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <div className="hidden text-right leading-tight xl:block">
                <a href={`tel:${site.phonePrimary}`} className="block font-display text-[1.375rem] font-bold tabular-nums text-ink hover:text-royal">
                  {site.phonePrimaryLabel.replace("+91 ", "")}
                </a>
                <a href={`mailto:${site.email}`} className="block text-[0.875rem] text-ink/75 hover:text-royal">
                  {site.email}
                </a>
              </div>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 hidden min-h-12 items-center gap-2 rounded-[8px] bg-sun px-5 text-[1.0625rem] font-semibold text-ink sweep sm:inline-flex"
              >
                <WhatsAppIcon className="h-6 w-6" />
                Enquire
              </a>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                className="flex h-12 w-12 flex-col items-center justify-center gap-[6px] rounded-[8px] border border-line transition-colors hover:border-navy xl:hidden"
              >
                <span className="h-0.5 w-6 bg-ink" />
                <span className="h-0.5 w-6 bg-ink" />
              </button>
            </div>
          </div>
          <ChargeCable />
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-navy text-white"
          >
            <div className="container-x flex h-[5.5rem] items-center justify-between">
              <Logo light />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-white/60"
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <div className="container-x pb-14 pt-8 sm:pt-12">
              <p className="eyebrow text-white/40">Menu</p>

              <nav aria-label="Mobile products" className="mt-5 flex flex-col">
                {powerMenus.map((menu, index) => {
                  const isOpen = expanded === menu.href;
                  const menuActive =
                    pathname === menu.href ||
                    menu.items.some((item) => item.href === pathname);
                  return (
                    <motion.div
                      key={menu.href}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + index * 0.04, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="border-b border-white/12"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <Link
                          href={menu.href}
                          onClick={() => setOpen(false)}
                          className={`display flex-1 py-3.5 text-[clamp(1.6rem,6vw,2.6rem)] transition-colors hover:text-volt-light ${
                            menuActive ? "text-volt-light" : "text-white"
                          }`}
                        >
                          {menu.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : menu.href)}
                          aria-expanded={isOpen}
                          aria-label={`${isOpen ? "Collapse" : "Expand"} ${menu.label}`}
                          className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 text-white transition-colors hover:border-white/60"
                        >
                          <Chevron className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-1 pb-4 pl-1">
                              {menu.items.map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center justify-between gap-3 py-2.5 pr-2 text-[0.92rem] text-white/65 transition-colors hover:text-volt-light"
                                >
                                  <span>{item.label}</span>
                                  <span className="font-sans text-[0.72rem] text-white/30">{item.meta}</span>
                                </Link>
                              ))}
                              <Link
                                href={menu.href}
                                onClick={() => setOpen(false)}
                                className="mt-1 inline-flex w-fit items-center gap-2 font-sans text-[0.8rem] font-medium text-volt-light"
                              >
                                View all {menu.label.toLowerCase()}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </nav>

              <Link
                href="/chargers"
                onClick={() => setOpen(false)}
                aria-current={isActive("/chargers") ? "page" : undefined}
                className={`mt-1 flex items-center justify-between border-b border-white/12 py-3 transition-colors hover:text-volt-light ${
                  isActive("/chargers") ? "text-volt-light" : "text-white"
                }`}
              >
                <span className="display text-[clamp(1.6rem,6vw,2.6rem)]">Chargers</span>
                <span className="eyebrow text-white/35">New</span>
              </Link>

              <Link
                href="/products/tbs-san-cell"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-2 border-b border-white/40 pb-1 font-sans text-[0.9rem] font-semibold text-white transition-colors hover:text-white"
              >
                Our best seller: SAN 100 cell
              </Link>

              <p className="eyebrow mt-9 text-white/40">Explore</p>
              <nav aria-label="Mobile" className="mt-3 flex flex-col">
                {mobileLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.32 + index * 0.035, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className="group flex items-baseline justify-between border-b border-white/12 py-3"
                    >
                      <span
                        className={`display text-[clamp(1.4rem,5vw,2.1rem)] transition-colors group-hover:text-volt-light ${
                          isActive(link.href) ? "text-volt-light" : "text-white"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="sr-only">
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.64, duration: 0.6 }}
                className="mt-9 grid gap-6 sm:grid-cols-2"
              >
                <div>
                  <p className="eyebrow text-white/40">Talk to us</p>
                  <a href={`tel:${site.phonePrimary}`} className="mt-2 block font-grotesk text-xl font-semibold tracking-tight text-white">
                    {site.phonePrimaryLabel}
                  </a>
                  <a href={`mailto:${site.email}`} className="mt-1 block text-sm text-white/60 underline-offset-4 hover:underline">
                    {site.email}
                  </a>
                </div>
                <div className="sm:text-right">
                  <p className="eyebrow text-white/40">Plant</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {site.address.line1}
                    <br />
                    {site.address.line2}, {site.address.city} (M.P.) {site.address.pin}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                  <WhatsAppIcon className="h-5 w-5" />
                  Enquire on WhatsApp
                </a>
                <Link href="/dealership" onClick={() => setOpen(false)} className="btn btn-ghost border-white/25 text-white hover:border-white hover:bg-white/5">
                  Become a dealer
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
