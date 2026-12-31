"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./Journey.module.css";

export type Chapter = { year: string; content: ReactNode };

/** The year stays put while its chapter scrolls past, filling up like a battery. */
export function Journey({ chapters }: { chapters: Chapter[] }) {
  const list = useRef<HTMLOListElement>(null);
  const year = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(list.current?.children ?? []);
      const line = window.innerHeight * 0.55;
      let at = 0;
      items.forEach((item, index) => {
        if (item.getBoundingClientRect().top <= line) at = index;
      });
      const box = items[at]?.getBoundingClientRect();
      if (!box) return;
      const level = Math.min(1, Math.max(0, (line - box.top) / (box.height * 0.8)));
      year.current?.style.setProperty("--level", level.toFixed(3));
      setActive(at);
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
    <div className={`container-x ${styles.track}`}>
      <div aria-hidden="true" className={`${styles.rail} py-3 lg:py-0`}>
        <span ref={year} className={styles.year}>
          {chapters[active].year}
        </span>
      </div>
      <ol ref={list} data-own-motion="">
        {chapters.map((chapter) => (
          <li key={chapter.year} className={styles.chapter}>
            <span className="sr-only">{chapter.year}</span>
            {chapter.content}
          </li>
        ))}
      </ol>
    </div>
  );
}
