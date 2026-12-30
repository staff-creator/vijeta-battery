"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import charger from "../../../public/home/range/charger.webp";
import inverter880 from "../../../public/home/range/inverter-880.webp";
import inverter950q from "../../../public/home/range/inverter-950q.webp";
import san100 from "../../../public/home/range/san-100.webp";
import san200 from "../../../public/home/range/san-200.webp";
import short150 from "../../../public/home/range/short-150.webp";
import tall150 from "../../../public/home/range/tall-150.webp";
import tall225 from "../../../public/home/range/tall-225.webp";
import { whatsappLink } from "./whatsapp";
import styles from "./ProductStage.module.css";

type Product = { name: string; full: string; line: string; facts: [string, string][]; href: string; image: StaticImageData; alt: string; tone: string };

/** Every figure here is on the product pages; the photos are all front-on. */
const products: Product[] = [
  { name: "150 Ah tall", full: "150 Ah tall battery", line: "The usual pick for a home inverter.", facts: [["Backup at 300 W", "About 3 hours"], ["Inverter", "700 to 1100 VA"], ["Height", "47 cm"]], href: "/products/inverter-batteries#150ah", image: tall150, alt: "Vijeta 150 Ah tall tubular battery, front", tone: "#cfe0ff" },
  { name: "150 Ah short", full: "150 Ah short battery", line: "Same backup, for a lower shelf.", facts: [["Backup at 300 W", "About 3 hours"], ["Inverter", "700 to 1100 VA"], ["Handles", "Side clips"]], href: "/products/inverter-batteries#150ah-short", image: short150, alt: "Vijeta 150 Ah short tubular battery, front", tone: "#d9f3bd" },
  { name: "225 Ah tall", full: "225 Ah tall battery", line: "For longer cuts and bigger inverters.", facts: [["Backup at 300 W", "About 5 hours"], ["Inverter", "900 to 1500 VA"], ["Height", "47 cm"]], href: "/products/inverter-batteries#225ah", image: tall225, alt: "Vijeta tall tubular battery, the case the 225 Ah comes in", tone: "#cfe0ff" },
  { name: "880 VA inverter", full: "Vijeta 880 VA inverter", line: "Lights, fans and small appliances.", facts: [["Power", "680 W"], ["Battery", "One 150 Ah"], ["Switches in", "Under 20 ms"]], href: "/products/home-inverters#880va", image: inverter880, alt: "Front of the Vijeta 880 VA home inverter", tone: "#d9f3bd" },
  { name: "950Q solar", full: "Micromax 950Q solar inverter", line: "Charges from solar panels or the mains.", facts: [["Power", "760 W"], ["Charges from", "Solar or mains"], ["Switches in", "Under 15 ms"]], href: "/products/home-inverters#950q", image: inverter950q, alt: "Front of the Micromax 950Q solar home inverter", tone: "#ffdcc2" },
  { name: "SAN 100", full: "SAN 100 cell", line: "A clear 2 V cell for industry and solar.", facts: [["Voltage", "2 V"], ["Capacity", "100 Ah"], ["Type", "Tubular"]], href: "/products/tbs-san-cell", image: san100, alt: "Front of the Vijeta SAN 100 cell", tone: "#cfe0ff" },
  { name: "SAN 200", full: "SAN 200 cell", line: "Twice the capacity of the SAN 100.", facts: [["Voltage", "2 V"], ["Capacity", "200 Ah"], ["Type", "Tubular"]], href: "/products/san-200", image: san200, alt: "Front of the Vijeta SAN 200 cell", tone: "#e2ddff" },
  { name: "Charger", full: "Battery charger", line: "For 15-cell lead acid banks.", facts: [["Output", "30 V"], ["Current", "10 A"], ["Control", "Coarse and fine"]], href: "/chargers", image: charger, alt: "Front panel of the Vijeta 30 V, 10 A charger", tone: "#d9f3bd" },
];

export function ProductStage() {
  const [index, setIndex] = useState(0);
  const [back, setBack] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const start = useRef(0);
  const product = products[index];

  const go = (next: number) => {
    const to = (next + products.length) % products.length;
    setBack(next < index);
    setIndex(to);
    const tab = rail.current?.children[to] as HTMLElement | undefined;
    if (tab && rail.current) rail.current.scrollTo({ left: tab.offsetLeft - (rail.current.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
  };

  return (
    <div className="container-x">
      <div
        className={styles.stage}
        style={{ backgroundColor: product.tone }}
        onTouchStart={(event) => (start.current = event.touches[0].clientX)}
        onTouchEnd={(event) => {
          const moved = event.changedTouches[0].clientX - start.current;
          if (Math.abs(moved) > 45) go(index + (moved < 0 ? 1 : -1));
        }}
      >
        <button type="button" onClick={() => go(index - 1)} aria-label="Previous product" className={`${styles.turn} ${styles.prev}`}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.5 4-6 6 6 6" /></svg>
        </button>
        <div key={index} data-back={back} className={styles.show}>
          <div className={styles.photo}>
            <Image src={product.image} alt={product.alt} fill sizes="(max-width: 1023px) 85vw, 620px" className={styles.shot} />
          </div>
          <div aria-live="polite" className={styles.info}>
            <h3 className="font-display text-[clamp(2rem,3.4vw,3.125rem)] font-bold leading-none">{product.full}</h3>
            <p className="mt-2 text-[1.125rem] leading-snug lg:text-[1.25rem]">{product.line}</p>
            <dl className={styles.facts}>
              {product.facts.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 grid gap-1 sm:grid-cols-2 sm:gap-3 lg:mt-7">
              <a href={whatsappLink(`Hi VIJETA, please send me the price of the ${product.full}.`)} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2.5 rounded-[8px] bg-ink px-5 text-[1.125rem] font-semibold text-white">
                <WhatsAppIcon className="h-6 w-6" />
                Ask the price
              </a>
              <Link href={product.href} className="flex min-h-12 items-center justify-center text-[1.0625rem] font-semibold underline underline-offset-4">
                See the details
              </Link>
            </div>
          </div>
        </div>
        <button type="button" onClick={() => go(index + 1)} aria-label="Next product" className={`${styles.turn} ${styles.next}`}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7.5 4 6 6-6 6" /></svg>
        </button>
      </div>

      <div ref={rail} className={`no-scrollbar ${styles.rail}`} role="group" aria-label="Pick a product">
        {products.map((item, at) => (
          <button key={item.name} type="button" aria-pressed={at === index} onClick={() => go(at)} className={styles.tab}>
            <span className={styles.thumb}>
              <Image src={item.image} alt="" fill sizes="110px" className="object-contain object-bottom" />
            </span>
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
