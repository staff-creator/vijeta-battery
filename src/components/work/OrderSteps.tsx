"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { tenderSteps } from "@/lib/heritage";
import styles from "./OrderSteps.module.css";

/** One real photo per step, in the order of tenderSteps. */
const photos = [
  { src: "/products/san-200-detail.jpg", focus: "50% 42%" },
  { src: "/owner-ajay-kumar-jain-office.jpg", focus: "50% 78%" },
  { src: "/quality-checking.jpg", focus: "50% 35%" },
  { src: "/dispatch-packaging.jpg", focus: "50% 50%" },
  { src: "/products/cells-stacked.jpg", focus: "40% 50%" },
];

/** Five photo panels. The open one is wide with its words; it moves on by itself until someone picks a step. */
export function OrderSteps() {
  const box = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        window.clearInterval(timer);
        if (entries[entries.length - 1].isIntersecting) timer = window.setInterval(() => setActive((at) => (at + 1) % tenderSteps.length), 4000);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [picked]);

  return (
    <ol ref={box} data-own-motion="" className={styles.steps}>
      {tenderSteps.map((step, at) => (
        <li key={step.title} data-on={at === active}>
          <Image src={photos[at].src} alt="" fill sizes="(max-width: 1023px) 100vw, 55vw" style={{ objectPosition: photos[at].focus }} />
          <button
            type="button"
            aria-expanded={at === active}
            onClick={() => {
              setPicked(true);
              setActive(at);
            }}
          >
            <span className={styles.number}>{at + 1}</span>
            <span className={styles.title}>{step.title}</span>
          </button>
          <p>{step.copy}</p>
        </li>
      ))}
    </ol>
  );
}
