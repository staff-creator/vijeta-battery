"use client";

import Image from "next/image";
import { useState } from "react";
import { Clip } from "@/components/page/Clip";
import { qualityChecks } from "@/lib/heritage";
import cell from "../../../public/home/range/san-100-angle.webp";
import terminals from "../../../public/home/range/san-100-terminals.webp";
import styles from "./FourChecks.module.css";

/** Each check moves the picture to the part being checked. */
export function FourChecks() {
  const [step, setStep] = useState(0);

  return (
    <div className="container-x grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-16 lg:gap-y-8">
      <h2 className="text-[clamp(2.375rem,5vw,4.25rem)] leading-[0.98] lg:col-start-2 lg:self-end">Four checks before it&rsquo;s packed</h2>
      <div data-tiles="" data-step={step} className={`${styles.stage} lg:col-start-1 lg:row-span-2 lg:row-start-1`}>
        {step === 0 && (
          <Clip
            src="/home/plates.mp4"
            poster="/home/plates.jpg"
            label="Stacking the plates by hand"
            focus="60% 50%"
            sizes="(max-width: 1023px) 130vw, 1000px"
            className={styles.clip}
          />
        )}
        <Image src={cell} alt="Vijeta SAN 100 cell, its plates and electrolyte level visible through the clear container" sizes="(max-width: 1023px) 80vw, 560px" className={styles.cell} />
        <Image src={terminals} alt="Top of the cell: blue negative terminal, vent plug and red positive terminal" sizes="(max-width: 1023px) 80vw, 560px" className={styles.terminals} />
      </div>
      <ol data-own-motion="" className="grid content-start gap-2 lg:gap-3">
        {qualityChecks.map((check, index) => (
          <li key={check.title}>
            <button type="button" aria-pressed={index === step} onClick={() => setStep(index)} className={styles.check}>
              <span aria-hidden="true" className={styles.number}>
                {index + 1}
              </span>
              <span>
                <span className="block font-display text-[1.375rem] font-bold leading-tight lg:text-[1.75rem]">{check.title.replace("&", "and")}</span>
                <span className="block text-[1rem] leading-snug lg:text-[1.125rem]">{check.copy}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
