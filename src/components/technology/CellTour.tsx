"use client";

import Image from "next/image";
import { h2 } from "@/components/page/kit";
import styles from "./Technology.module.css";
import { useAutoStep } from "./useAutoStep";

/** Copy follows the SAN 100 entry in industrialProducts.ts. x and y are percentages of the photo. */
const parts = [
  { x: 74, y: 5, title: "Terminals", copy: "Threaded brass. Red is positive and blue is negative, so nobody wires it backwards." },
  { x: 50, y: 4, title: "Vent plug", copy: "Micro porous ceramic. It lets gas out while the cell charges." },
  { x: 30, y: 24, title: "Clear container", copy: "Transparent SAN. You can check the acid level and the plates without opening the cell." },
  { x: 58, y: 37, title: "Separators", copy: "High porosity envelopes that keep the plates apart and still let the acid move freely." },
  { x: 47, y: 68, title: "Tubular plates", copy: "Cast on high-pressure HADI machines, inside acid-resistant polyester gauntlets. They resist corrosion, so the cell lasts longer." },
];

/** The real cell. Tap a dot or a name and it tells you what that part does. */
export function CellTour() {
  const { box, active, pick } = useAutoStep<HTMLDivElement>(parts.length, 3800);

  return (
    <section id="technology" className="section-y scroll-mt-[var(--nav-h)] bg-paper">
      <div ref={box} className={`container-x ${styles.tour}`}>
        <h2 className={h2}>Look inside our SAN 100</h2>
        <div className={styles.photo}>
          <Image src="/products/san-100-angle-cut.webp" alt="Vijeta SAN 100 cell with its plates showing through the clear container" width={785} height={1400} sizes="(max-width: 1023px) 60vw, 24rem" />
          {parts.map((part, at) => (
            <button
              key={part.title}
              type="button"
              aria-label={part.title}
              aria-pressed={at === active}
              onClick={() => pick(at)}
              className={styles.dot}
              style={{ left: `${part.x}%`, top: `${part.y}%` }}
            />
          ))}
        </div>
        <ul data-own-motion="" className={styles.parts}>
          {parts.map((part, at) => (
            <li key={part.title} data-on={at === active}>
              <button type="button" aria-expanded={at === active} onClick={() => pick(at)}>
                {part.title}
              </button>
              <div>
                <p>{part.copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
