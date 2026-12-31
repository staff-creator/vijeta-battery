"use client";

import { useRef, type ReactNode } from "react";
import { Creeper } from "./Creeper";
import styles from "./Journey.module.css";

export type Chapter = { year: string; content: ReactNode };

/** The family's story down one climbing stem. Years and chapters swap sides on wide screens. */
export function Journey({ chapters }: { chapters: Chapter[] }) {
  const track = useRef<HTMLDivElement>(null);
  return (
    <div className="container-x">
      <div ref={track} className={styles.track}>
        <Creeper track={track} />
        <ol data-own-motion="">
          {chapters.map((chapter) => (
            <li key={chapter.year} className={styles.chapter}>
              <p data-year="" className={styles.year}>
                {chapter.year}
              </p>
              <div className={styles.words}>{chapter.content}</div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
