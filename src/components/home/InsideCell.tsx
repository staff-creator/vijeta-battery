"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import cell from "../../../public/home/range/san-200.webp";
import styles from "./InsideCell.module.css";

/** Part positions are shares of the photo. Facts come from industrialProducts.ts. */
const parts = [
  { title: "Red and blue terminals", copy: "Positive and negative are easy to tell apart, so nobody wires it backwards.", box: { top: 0, height: 6.5 } },
  { title: "A case you can see through", copy: "Check the acid level and the plates from outside. No need to open anything.", box: { top: 6.5, height: 24 } },
  { title: "Tubular plates", copy: "Made to be drained and charged again and again, which is the daily job in plants and substations.", box: { top: 30.5, height: 61 } },
];

/** The cell stays put while the page scrolls: it charges up, and each part lights as you pass it. */
export function InsideCell() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = track.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -top / Math.max(1, height - window.innerHeight)));
      el.style.setProperty("--level", progress.toFixed(3));
      setActive(Math.min(parts.length - 1, Math.floor(progress * parts.length)));
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <div ref={track} className={styles.track}>
      <div className={styles.pin}>
        <h2 className="container-x text-center text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.98]">What&rsquo;s inside a cell</h2>
        <div className={`container-x ${styles.scene}`}>
          <div className={styles.cell}>
            <span className={styles.glow} />
            <Image src={cell} alt="Vijeta SAN 200 cell from the front, its plates showing through the clear case" sizes="(max-width: 1023px) 40vw, 260px" className={styles.photo} />
            <span aria-hidden="true" className={styles.ring} style={{ top: `${parts[active].box.top}%`, height: `${parts[active].box.height}%` }} />
          </div>
          <ol data-own-motion="" className={styles.parts}>
            {parts.map((part, at) => (
              <li key={part.title} data-on={at === active}>
                <h3>{part.title}</h3>
                <p>{part.copy}</p>
              </li>
            ))}
          </ol>
        </div>
        <Link href="/technology" className="mx-auto inline-flex min-h-11 items-center text-[1.0625rem] font-semibold underline underline-offset-4">
          How a battery works
        </Link>
      </div>
    </div>
  );
}
