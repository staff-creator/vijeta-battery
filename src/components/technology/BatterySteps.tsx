"use client";

import { h2 } from "@/components/page/kit";
import { plantSteps } from "@/lib/heritage";
import styles from "./Technology.module.css";
import { useAutoStep } from "./useAutoStep";

/** Eight steps drawn as one battery. Every step charges another cell. */
export function BatterySteps() {
  const { box, active, pick } = useAutoStep<HTMLDivElement>(plantSteps.length, 3200);

  return (
    <section id="steps" className="section-y scroll-mt-[var(--nav-h)] bg-mist">
      <div ref={box} className="container-x">
        <h2 className={h2}>Eight steps from lead to battery</h2>
        <ol data-own-motion="" className={styles.battery}>
          {plantSteps.map((step, at) => (
            <li key={step.title} data-on={at === active} data-full={at <= active}>
              <button type="button" aria-label={`Step ${at + 1}: ${step.title}`} aria-pressed={at === active} onClick={() => pick(at)}>
                {at + 1}
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.words}>
          {plantSteps.map((step, at) => (
            <div key={step.title} data-on={at === active}>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
