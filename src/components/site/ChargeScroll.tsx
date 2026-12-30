"use client";

import { useEffect, useRef, type RefObject } from "react";
import styles from "./ChargeScroll.module.css";

/** Writes how far down the page we are (0 to 1) into --charge, without re-rendering. */
function useCharge(ref: RefObject<HTMLElement | null>, label?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const charge = room > 0 ? Math.min(1, Math.max(0, window.scrollY / room)) : 0;
      el.style.setProperty("--charge", charge.toFixed(4));
      el.dataset.full = String(charge > 0.985);
      if (label?.current) label.current.textContent = `${Math.round(charge * 100)}%`;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    queue();
    const size = new ResizeObserver(queue);
    size.observe(document.body);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ref, label]);
}

/** Phones and tablets: a charging cable that runs along the bottom of the navbar and plugs in at the end of the page. */
export function ChargeCable() {
  const ref = useRef<HTMLDivElement>(null);
  useCharge(ref);
  return (
    <div ref={ref} aria-hidden="true" className={styles.cable}>
      <span className={styles.wire} />
      <svg viewBox="0 0 30 14" className={styles.plug}>
        <path d="M0 5.5h5V9H0zM5 1h11a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H5z" />
        <path d="M20 3.2h8v2.2h-8zM20 8.6h8v2.2h-8z" />
      </svg>
    </div>
  );
}

/** Desktop: a battery in the page margin that charges as you read. */
export function ChargeBattery() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useCharge(ref, label);
  return (
    <div ref={ref} aria-hidden="true" className={styles.battery}>
      <span className={styles.lead} />
      <span className={styles.cap} />
      <span className={styles.case}>
        <span className={styles.fill} />
        <svg viewBox="0 0 12 20" className={styles.bolt}>
          <path d="M7.5 0 0 11.5h4.6L3.8 20 12 7.6H7z" />
        </svg>
      </span>
      <span ref={label} className={styles.percent}>
        0%
      </span>
    </div>
  );
}
