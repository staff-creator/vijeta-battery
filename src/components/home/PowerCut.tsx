"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";
import { whatsappLink } from "@/components/home/whatsapp";
import tall150 from "../../../public/home/range/tall-150.webp";
import tall225 from "../../../public/home/range/tall-225.webp";
import styles from "./PowerCut.module.css";

/** Hours at 300 W come straight from the client's product sheet (homeProducts.ts). Nothing else is calculated. */
const batteries: { name: string; hours: number; image: StaticImageData; href: string }[] = [
  { name: "150 Ah", hours: 3, image: tall150, href: "/products/inverter-batteries#150ah" },
  { name: "225 Ah", hours: 5, image: tall225, href: "/products/inverter-batteries#225ah" },
];

const starts = [18, 19, 20, 21, 22, 23];
const night = Array.from({ length: 10 }, (_, index) => 18 + index);

const clock = (hour: number) => {
  const h = hour % 24;
  return h === 0 ? "midnight" : `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;
};

export function PowerCut() {
  const [start, setStart] = useState(20);

  return (
    <div className="container-x">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
        <div>
          <h2 className="text-[clamp(2.375rem,5vw,4.25rem)] leading-[0.98]">How long will it run?</h2>
          <p className="mt-3 max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/90 lg:text-[1.25rem]">
            Pick when your power goes. This is what each battery gives you with 300 W switched on.
          </p>
        </div>
        <div role="group" aria-label="When does the power go?" className="grid grid-cols-6 gap-1.5 sm:gap-2">
          {starts.map((hour) => (
            <button
              key={hour}
              type="button"
              aria-pressed={hour === start}
              onClick={() => setStart(hour)}
              className={styles.hour}
            >
              {hour - 12} <span>pm</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-9 lg:mt-12 lg:gap-6">
        {batteries.map((battery) => {
          const end = start + battery.hours;
          return (
            <div key={battery.name} className={styles.row}>
              <Link href={battery.href} className={styles.battery}>
                <Image src={battery.image} alt="" sizes="120px" className="h-auto w-[4.5rem] lg:w-[6.5rem]" />
                <span className="font-display text-[1.5rem] font-bold leading-none underline underline-offset-4 lg:text-[1.75rem]">{battery.name}</span>
              </Link>
              <div aria-hidden="true" className={styles.night}>
                {night.map((hour) => (
                  <span
                    key={hour}
                    className={styles.window}
                    data-power={hour < start ? "mains" : hour < end ? "battery" : "off"}
                    style={{ transitionDelay: hour >= start && hour < end ? `${(hour - start) * 90}ms` : "0ms" }}
                  >
                    {hour % 12 || 12}
                  </span>
                ))}
              </div>
              <p aria-live="polite" className={styles.result}>
                <span className="block text-[1rem] leading-tight text-white/90 lg:text-[1.125rem]">About {battery.hours} hours, until</span>
                <span className="block font-display text-[2rem] font-bold leading-none lg:text-[3rem]">{clock(end)}</span>
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-5 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
        <ul data-own-motion="" className="flex flex-wrap gap-x-6 gap-y-2 text-[1rem]">
          {[
            ["mains", "Mains on"],
            ["battery", "On battery"],
            ["off", "Battery empty"],
          ].map(([power, label]) => (
            <li key={power} className="flex items-center gap-2">
              <span aria-hidden="true" data-power={power} className={styles.key} />
              {label}
            </li>
          ))}
        </ul>
        <a
          href={whatsappLink("Hi VIJETA, I need backup for power cuts at home. This is what I want to keep running: ")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center justify-center rounded-[8px] bg-sun px-7 text-center text-[1.125rem] font-semibold text-ink sweep"
        >
          Send us what you run
        </a>
      </div>
    </div>
  );
}
