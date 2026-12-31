"use client";

import Image from "next/image";
import { useState } from "react";
import { whatsappLink } from "@/components/home/whatsapp";
import { body, gold, h2 } from "@/components/page/kit";
import styles from "./Technology.module.css";

export type CellSize = { ah: number; charge: string; weight: number; acid: number; length: string; width: string; height: string };

const volts = [12, 24, 48];
const round = (value: number) => (value < 100 ? Math.round(value * 10) / 10 : Math.round(value)).toLocaleString("en-IN");

/** Pick a capacity and a voltage. Totals come straight from the SAN 100 size table. */
export function BankBuilder({ sizes }: { sizes: CellSize[] }) {
  const [at, setAt] = useState(0);
  const [volt, setVolt] = useState(12);
  const size = sizes[at];
  const cells = volt / 2;
  const tallest = Math.max(...sizes.map((item) => parseFloat(item.height)));
  const results = [
    { label: "Cells", value: String(cells) },
    { label: "Weight with acid", value: `${round(cells * size.weight)} kg` },
    { label: "Acid", value: `${round(cells * size.acid)} litres` },
    { label: "Charging current to start", value: `${size.charge} A` },
  ];

  return (
    <section className="section-y bg-mist">
      <div className="container-x">
        <h2 className={h2}>Work out your battery bank</h2>
        <p className={`mt-4 max-w-[36rem] ${body}`}>Each cell gives 2 V, so you join them until you reach the voltage you need. Pick a SAN cell from 100 to 600 Ah and see what it comes to. Need a bigger one? Ask us.</p>
        <div className={styles.bank}>
          <div className={styles.controls}>
            <label htmlFor="cell-size">
              Capacity <b>{size.ah} Ah</b>
            </label>
            <input id="cell-size" type="range" min={0} max={sizes.length - 1} value={at} aria-valuetext={`${size.ah} Ah`} onChange={(event) => setAt(Number(event.target.value))} />
            <fieldset>
              <legend>Voltage</legend>
              {volts.map((item) => (
                <button key={item} type="button" aria-pressed={item === volt} onClick={() => setVolt(item)}>
                  {item} V
                </button>
              ))}
            </fieldset>
            <p>
              One cell is {size.length} × {size.width} × {size.height} mm.
            </p>
          </div>
          <div aria-hidden="true" className={styles.rack}>
            {Array.from({ length: 24 }, (_, index) => (
              <span key={index} data-on={index < cells} style={{ transitionDelay: `${(index % 12) * 25}ms` }}>
                <Image src="/home/range/san-100.webp" alt="" width={313} height={1100} sizes="4rem" style={{ height: `${(parseFloat(size.height) / tallest) * 100}%` }} />
              </span>
            ))}
          </div>
        </div>
        <dl aria-live="polite" className={styles.results}>
          {results.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
          <a href={whatsappLink(`Hi Vijeta Batteries, I need a ${volt} V, ${size.ah} Ah battery bank (${cells} cells). What would it cost?`)} target="_blank" rel="noopener noreferrer" className={gold}>
            Ask the price on WhatsApp
          </a>
          <p className={body}>Weights can vary by 5%. We&apos;ll confirm everything before you order.</p>
        </div>
      </div>
    </section>
  );
}
