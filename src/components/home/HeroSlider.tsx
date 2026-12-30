"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import car from "../../../public/finder/car-suv.webp";
import rickshaw from "../../../public/finder/auto-rickshaw.webp";
import truck from "../../../public/home/range/commercial.webp";
import tractor from "../../../public/home/range/tractor.webp";
import charger from "../../../public/home/range/charger.webp";
import inverter from "../../../public/home/range/inverter-880.webp";
import san100 from "../../../public/home/range/san-100.webp";
import san200 from "../../../public/home/range/san-200.webp";
import short150 from "../../../public/home/range/short-150.webp";
import tall150 from "../../../public/home/range/tall-150.webp";
import styles from "./HeroSlider.module.css";

/**
 * The designer's banners go here. Put the files in public/home/banners and add
 * one line each; while the list has anything in it, it replaces the slides below.
 *   { src: "/home/banners/home.webp", phone: "/home/banners/home-phone.webp", alt: "…", href: "/products" }
 */
const banners: { src: string; phone?: string; alt: string; href: string }[] = [];

type Item = { image: StaticImageData; alt: string; /** Share of the group's width. */ width: number; /** The same on phones, where the group can wrap; 0 leaves it out. */ phone: number };
type Slide = { tone: string; title: string; line: string; link: { label: string; href: string }; items: Item[]; /** Low, wide items get more room. */ wide?: boolean };

const slides: Slide[] = [
  {
    tone: styles.blue,
    title: "Lights on, even when the power isn’t",
    line: "Tubular batteries and inverters for homes and shops.",
    link: { label: "See home batteries", href: "/products/inverter-batteries" },
    items: [
      { image: inverter, alt: "Vijeta 880 VA home inverter", width: 27, phone: 0 },
      { image: tall150, alt: "Vijeta 150 Ah tall battery", width: 37, phone: 53 },
      { image: short150, alt: "Vijeta 150 Ah short battery", width: 33, phone: 44 },
    ],
  },
  {
    tone: styles.green,
    wide: true,
    title: "Turn the key and go",
    line: "Batteries for cars, tractors, autos and trucks, with up to 36 months of warranty.",
    link: { label: "See vehicle batteries", href: "/products#vehicles" },
    items: [
      { image: tractor, alt: "Tractor", width: 23, phone: 41 },
      { image: car, alt: "Car", width: 33, phone: 55 },
      { image: rickshaw, alt: "Auto rickshaw", width: 17, phone: 32 },
      { image: truck, alt: "Truck", width: 24, phone: 44 },
    ],
  },
  {
    tone: styles.sky,
    title: "Backup for plants and substations",
    line: "2 V tubular cells you can see into, from 100 Ah up.",
    link: { label: "See industrial cells", href: "/products/tbs-san-cell" },
    items: [
      { image: san100, alt: "Vijeta SAN 100 cell", width: 11, phone: 18 },
      { image: san200, alt: "Vijeta SAN 200 cell", width: 16, phone: 27 },
      { image: charger, alt: "Vijeta battery charger", width: 34, phone: 50 },
    ],
  },
];

const count = banners.length || slides.length;
const HOLD = 6500;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [resting, setResting] = useState(false);
  const start = useRef(0);

  useEffect(() => {
    if (stopped || resting || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden && window.scrollY < window.innerHeight) setIndex((index + 1) % count);
      else setResting(false);
    }, HOLD);
    return () => window.clearTimeout(timer);
  }, [index, stopped, resting]);

  // Paused off screen: pick up again once the hero is back.
  useEffect(() => {
    const onScroll = () => setResting(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (next: number) => setIndex((next + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What we make"
      className={banners.length ? styles.bannerHero : styles.hero}
      onTouchStart={(event) => (start.current = event.touches[0].clientX)}
      onTouchEnd={(event) => {
        const moved = event.changedTouches[0].clientX - start.current;
        if (Math.abs(moved) > 45) go(index + (moved < 0 ? 1 : -1));
      }}
    >
      {banners.length ? <h1 className="sr-only">VIJETA batteries for homes, vehicles and industry</h1> : null}
      {banners.map((banner, at) => (
        <Link key={banner.src} href={banner.href} inert={at !== index} data-on={at === index} className={styles.slide}>
          <picture>
            {banner.phone && <source media="(max-width: 639px)" srcSet={banner.phone} />}
            <img src={banner.src} alt={banner.alt} fetchPriority={at ? "low" : "high"} className={styles.banner} />
          </picture>
        </Link>
      ))}
      {!banners.length &&
        slides.map((slide, at) => {
          const Title = at === 0 ? "h1" : "h2";
          return (
            <div key={slide.title} inert={at !== index} data-on={at === index} className={`${styles.slide} ${slide.tone}`}>
              <div className={`container-x ${styles.inner}`}>
                <div className={styles.words}>
                  <Title className="mx-auto max-w-[17ch] text-[clamp(2.75rem,6.2vw,5.5rem)] leading-[0.94]">{slide.title}</Title>
                  <p className="mx-auto mt-4 max-w-[34rem] text-balance text-[1.125rem] leading-snug lg:text-[1.375rem]">{slide.line}</p>
                  <div className="mt-6 flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-7">
                    <a href="#finder" className={styles.action}>
                      Find my battery
                    </a>
                    <Link href={slide.link.href} className="inline-flex min-h-12 items-center text-[1.0625rem] font-semibold underline underline-offset-4">
                      {slide.link.label}
                    </Link>
                  </div>
                </div>
                <div className={`${styles.group} ${slide.wide ? styles.wide : ""}`}>
                  {slide.items.map((item) => (
                    <Image
                      key={item.alt}
                      src={item.image}
                      alt={item.alt}
                      priority={at === 0}
                      sizes={`(max-width: 639px) ${item.phone || 1}vw, ${Math.round(item.width * 12)}px`}
                      style={{ "--w": `${item.width}%`, "--p": `${item.phone}%` } as React.CSSProperties}
                      data-phone={item.phone > 0}
                      className={styles.item}
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        })}

      {count > 1 && (
        <div className={styles.controls}>
          <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? "Play slides" : "Pause slides"} className={styles.pause}>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4 fill-current">
              {stopped ? <path d="M5 3l12 7-12 7z" /> : <path d="M4 3h4v14H4zM12 3h4v14h-4z" />}
            </svg>
          </button>
          {Array.from({ length: count }, (_, at) => (
            <button key={at} type="button" onClick={() => go(at)} aria-label={`Slide ${at + 1} of ${count}`} aria-current={at === index} className={styles.dot}>
              <span key={`${index}-${stopped}`} data-run={at === index && !stopped} style={{ animationDuration: `${HOLD}ms` }} />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
