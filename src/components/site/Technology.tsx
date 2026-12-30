"use client";

import { useState } from "react";
import { technology } from "@/lib/site";
import { CellDiagram } from "./CellDiagram";

/** Pick a part, the drawing lights it up. */
export function Technology() {
  const [active, setActive] = useState(0);
  const current = technology[active];

  return (
    <section id="technology" className="section-y bg-white">
      <div className="container-x grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h2 className="max-w-[13ch] text-[clamp(2.375rem,5vw,4.25rem)] leading-[0.98]">Tap a part to see what it does</h2>
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3">
            {technology.map((item, index) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={`min-h-16 rounded-[8px] border-2 border-royal px-4 py-2 text-left text-[1.0625rem] font-semibold leading-tight transition-colors sm:text-[1.1875rem] ${
                  index === active ? "bg-royal text-white" : "bg-white text-royal hover:bg-mist"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-6 max-w-[34rem] text-[1.125rem] leading-relaxed text-ink/80 sm:min-h-[8rem]">
            {current.copy}
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-mist px-6 py-7 sm:px-14 sm:py-12">
          <div className="mx-auto max-w-[26rem]">
            <CellDiagram highlight={current.highlight} />
          </div>
        </div>
      </div>
    </section>
  );
}
