"use client";

import Image from "next/image";
import { useState } from "react";
import san100 from "../../../public/home/range/san-100.webp";
import styles from "./CellBank.module.css";

/** "Six 2 V cells in series make a 12 V bank, 12 make 24 V and 24 make 48 V." (industrialProducts.ts) */
const banks = [
  { volts: 12, cells: 6 },
  { volts: 24, cells: 12 },
  { volts: 48, cells: 24 },
];

export function CellBank() {
  const [bank, setBank] = useState(banks[1]);

  return (
    <div className={styles.panel}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="font-display text-[1.75rem] font-bold leading-[1.05] sm:text-[2.25rem]">
          {bank.cells} cells make a {bank.volts} V bank
        </p>
        <div role="group" aria-label="Bank voltage" className="grid grid-cols-3 gap-2 sm:w-[21rem]">
          {banks.map((option) => (
            <button key={option.volts} type="button" aria-pressed={option === bank} onClick={() => setBank(option)} className={styles.volts}>
              {option.volts} V
            </button>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className={styles.cells}>
        {Array.from({ length: 24 }, (_, index) => (
          <Image
            key={index}
            src={san100}
            alt=""
            sizes="64px"
            data-on={index < bank.cells}
            className={styles.cell}
            style={{ transitionDelay: `${(index % 12) * 25}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
