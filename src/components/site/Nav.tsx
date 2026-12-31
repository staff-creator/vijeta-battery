"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Announcement } from "@/components/site/Announcement";
import { ChargeCable } from "@/components/site/ChargeScroll";
import { WhatsAppIcon } from "@/components/ui/Icons";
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
      photo: model.photo.src,
    })),
  })),
  {
    label: "Industrial cells",
    href: "/products#industry",
    items: [
      { label: "SAN 100", href: "/products/tbs-san-cell", meta: "100 Ah and up", photo: "/home/range/san-100.webp" },
      { label: "SAN 200", href: "/products/san-200", meta: "200 Ah", photo: "/home/range/san-200.webp" },
    ],
  },
  {
    label: "All products",
    href: "/products",
    items: [
      { label: "Vehicle batteries", href: "/products#vehicles", meta: "Cars, tractors, autos, trucks", photo: "/home/range/car-suv.webp" },
      { label: "Chargers", href: "/chargers", meta: "30 V, 10 A", photo: "/home/range/charger-full.webp" },
    ],
  },
];

/** Phone menu tiles under Products. */
const productTiles = [
  { label: "Vehicle batteries", href: "/products#vehicles", photo: "/home/range/car-suv.webp" },
  { label: "Inverter batteries", href: "/products/inverter-batteries", photo: "/home/range/tall-150.webp" },
  { label: "Home inverters", href: "/products/home-inverters", photo: "/home/range/inverter-880.webp" },
  { label: "Industrial cells", href: "/products#industry", photo: "/home/range/san-100-angle.webp" },
  { label: "Chargers", href: "/chargers", photo: "/home/range/charger-full.webp" },
  { label: "All products", href: "/products", photo: "/home/range/short-150.webp" },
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
          className={`absolute inset-x-0 bottom-0 h-[3px] bg-fill transition-opacity ${active || open ? "opacity-100" : "opacity-0"}`}
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-x-0 top-full z-[60] border-y border-line bg-paper shadow-[0_12px_40px_-16px_rgba(12,15,23,0.2)]"
          >
            <div className="container-x grid grid-cols-4 gap-8 py-8">
              {powerMenus.map((menu) => (
                <div key={menu.label}>
                  <Link href={menu.href} className="font-display text-[1.375rem] font-bold leading-tight hover:text-royal">
                    {menu.label}
                  </Link>
                  <ul className="mt-3 grid gap-1">
                    {menu.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} className="group -mx-2 flex items-center gap-3 rounded-[10px] p-2 transition-colors hover:bg-mist">
                          <span className="relative block h-14 w-16 flex-none">
                            <Image src={item.photo} alt="" fill sizes="64px" className="object-contain" />
                          </span>
                          <span className="leading-tight">
                            <span className="block text-[1.0625rem] font-semibold">{item.label}</span>
                            <span className="mt-0.5 block text-[0.9375rem] text-ink/75">{item.meta}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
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
  const [expanded, setExpanded] = useState(true);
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
      setExpanded(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header data-theme="light" className="fixed inset-x-0 top-0 z-50 bg-paper text-ink">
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
                    className={`absolute inset-x-0 bottom-0 h-[3px] bg-fill ${isActive(link.href) ? "opacity-100" : "opacity-0"}`}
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
                className="ml-2 hidden min-h-12 items-center gap-2 rounded-[8px] bg-sun px-5 text-[1.0625rem] font-semibold text-night sweep sm:inline-flex"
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
            data-theme="light"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-paper text-ink"
          >
            <div className="container-x flex h-[5.5rem] items-center justify-between">
              <Logo />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-12 w-12 items-center justify-center rounded-[8px] border border-line transition-colors hover:border-navy"
              >
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <div className="container-x pb-14 pt-1">
              <nav aria-label="Mobile">
                <ul>
                  {mobileLinks.map((link) => (
                    <li key={link.href} className="border-b border-line">
                      <div className="flex items-center justify-between gap-3">
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          aria-current={isActive(link.href) ? "page" : undefined}
                          className="flex min-h-14 flex-1 items-center font-display text-[1.75rem] font-bold leading-none"
                        >
                          {link.label}
                        </Link>
                        {link.href === "/products" && (
                          <button
                            type="button"
                            onClick={() => setExpanded(!expanded)}
                            aria-expanded={expanded}
                            aria-label={expanded ? "Hide product types" : "Show product types"}
                            className="grid h-12 w-12 place-items-center rounded-[8px] bg-tile"
                          >
                            <Chevron className={`h-5 w-5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                          </button>
                        )}
                      </div>
                      {link.href === "/products" && expanded && (
                        <ul className="grid grid-cols-3 gap-2 pb-4">
                          {productTiles.map((tile) => (
                            <li key={tile.label}>
                              <Link href={tile.href} onClick={() => setOpen(false)} className="flex h-full flex-col rounded-[10px] bg-tile p-2 text-center">
                                <span className="relative block h-14">
                                  <Image src={tile.photo} alt="" fill sizes="110px" className="object-contain" />
                                </span>
                                <span className="mt-1.5 block text-[1rem] font-semibold leading-tight">{tile.label}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-7 flex min-h-14 items-center justify-center gap-3 rounded-[8px] bg-sun text-[1.125rem] font-semibold text-night">
                <WhatsAppIcon className="h-6 w-6" />
                Enquire on WhatsApp
              </a>
              <a href={`tel:${site.phonePrimary}`} className="mt-5 block font-display text-[1.75rem] font-bold">
                {site.phonePrimaryLabel}
              </a>
              <a href={`mailto:${site.email}`} className="mt-1 inline-flex min-h-11 items-center text-[1.0625rem] underline underline-offset-4">
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
