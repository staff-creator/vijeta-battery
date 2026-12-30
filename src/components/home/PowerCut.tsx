"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/components/home/whatsapp";
import tall150 from "../../../public/home/range/tall-150.webp";
import tall225 from "../../../public/home/range/tall-225.webp";
import { SectionHead } from "./SectionHead";
import styles from "./PowerCut.module.css";

/** Hours at 300 W come straight from the client's product sheet (homeProducts.ts). Nothing else is calculated. */
const batteries: { name: string; hours: number; image: StaticImageData }[] = [
  { name: "150 Ah battery", hours: 3, image: tall150 },
  { name: "225 Ah battery", hours: 5, image: tall225 },
];
const MAX = 5;
const hoursText = (hours: number) => `${hours} ${hours === 1 ? "hour" : "hours"}`;

export function PowerCut() {
  const [out, setOut] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  // Plays the cut through once when it comes into view, unless someone has already moved it.
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[entries.length - 1].isIntersecting) return;
        observer.disconnect();
        let hour = 0;
        timer = window.setInterval(() => {
          hour += 1;
          if (touched.current || hour > 2) return window.clearInterval(timer);
          setOut(hour);
        }, 1100);
      },
      { threshold: 0.55 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <>
      <SectionHead title="How long will it run?">Slide to see what&rsquo;s left in each battery, with 300 W switched on.</SectionHead>
      <div ref={box} className="container-x mt-7 lg:mt-10">
        <div className={styles.dial}>
          <label htmlFor="power-out" className="block text-center text-[1.125rem] font-semibold">
            The power has been out for
            <span className="block font-display text-[2.75rem] font-bold leading-none text-royal lg:text-[3.5rem]">{hoursText(out)}</span>
          </label>
          <input
            id="power-out"
            type="range"
            min={0}
            max={MAX}
            step={1}
            value={out}
            aria-valuetext={hoursText(out)}
            onPointerDown={() => (touched.current = true)}
            onChange={(event) => {
              touched.current = true;
              setOut(Number(event.target.value));
            }}
            style={{ "--at": out / MAX } as React.CSSProperties}
            className={styles.range}
          />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-6">
          {batteries.map((battery) => {
            const left = Math.max(0, battery.hours - out);
            return (
              <div key={battery.name} data-empty={left === 0} className={styles.card}>
                <Image src={battery.image} alt="" sizes="(max-width: 767px) 40vw, 240px" className={styles.photo} />
                <div className="min-w-0 flex-1">
                  <h3 className="text-[1.25rem] font-semibold leading-tight lg:text-[1.5rem]">{battery.name}</h3>
                  <div aria-hidden="true" className={styles.gauge}>
                    {Array.from({ length: battery.hours }, (_, cell) => (
                      <span key={cell} data-on={cell < left} />
                    ))}
                  </div>
                  <p className="font-display text-[1.75rem] font-bold leading-none lg:text-[2.25rem]">{left ? `About ${hoursText(left)} left` : "Empty"}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-7 text-center">
          <a
            href={whatsappLink("Hi VIJETA, I need backup for power cuts at home. This is what I want to keep running: ")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 w-full items-center justify-center rounded-[8px] bg-royal px-8 text-[1.125rem] font-semibold text-white sweep sm:w-auto"
          >
            Ask what will run your home
          </a>
        </div>
      </div>
    </>
  );
}
