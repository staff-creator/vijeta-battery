"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./StateMap.module.css";
import shapes from "./states.json";

/** Buyers from clientGroups in heritage.ts. Outlines: Natural Earth, public domain. */
const states: { name: keyof typeof shapes.states; buyers: string }[] = [
  { name: "Madhya Pradesh", buyers: "State Electricity Board, Power Transmission, Power Generating and Poorv Kshetra Vidyut Vitaran" },
  { name: "Chhattisgarh", buyers: "State Power Distribution and State Power Transmission" },
  { name: "Rajasthan", buyers: "State Electricity Board" },
  { name: "Gujarat", buyers: "Energy Transmission Corporation" },
  { name: "Maharashtra", buyers: "State Electricity Board" },
  { name: "Bihar", buyers: "State Electricity Board" },
];
const [homeX, homeY] = shapes.indore;

/** A shallow arc from Indore to the middle of a state. */
const route = ([x, y]: number[]) => `M${homeX} ${homeY}Q${(homeX + x) / 2} ${Math.min(homeY, y) - Math.abs(x - homeX) * 0.22 - 20} ${x} ${y}`;

/** Heading, map and names always fit one screen. It steps through the states until someone picks one. */
export function StateMap({ centred = false }: { centred?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const state = states[active];
  const shape = shapes.states[state.name];

  useEffect(() => {
    const el = box.current;
    if (!el || picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        window.clearInterval(timer);
        if (entries[entries.length - 1].isIntersecting) timer = window.setInterval(() => setActive((at) => (at + 1) % states.length), 2800);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [picked]);

  const pick = (at: number) => {
    setPicked(true);
    setActive(at);
  };

  return (
    <div ref={box} className={`container-x ${styles.stage}`}>
      <h2 className={centred ? "text-center" : ""}>State boards in six states</h2>
      <div className={styles.split}>
        <svg viewBox={`-6 -6 ${shapes.width + 12} ${shapes.height + 12}`} aria-hidden="true" className={styles.map}>
          {states.map((item, at) => (
            <path key={item.name} d={shapes.states[item.name].path} data-on={at === active} onClick={() => pick(at)} className={styles.state} />
          ))}
          {active > 0 && <path key={state.name} d={route(shape.at)} pathLength={1} className={styles.route} />}
          {active > 0 && <circle key={`${state.name}-end`} cx={shape.at[0]} cy={shape.at[1]} r="7" className={styles.end} />}
          <circle cx={homeX} cy={homeY} r="9" className={styles.pulse} />
          <circle cx={homeX} cy={homeY} r="8" className={styles.home} data-on={active === 0} />
          <text x={homeX + 16} y={homeY + 6} className={styles.label} data-on={active === 0}>
            Indore
          </text>
        </svg>
        <ul data-own-motion="" className={styles.names}>
          {states.map((item, at) => (
            <li key={item.name} data-on={at === active}>
              <button type="button" aria-expanded={at === active} onClick={() => pick(at)}>
                {item.name}
              </button>
              <div className={styles.more}>
                <p>{item.buyers}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={styles.phone}>
          <b>{state.name}</b>
          {state.buyers}
        </p>
      </div>
    </div>
  );
}
