"use client";

import { useEffect, useRef, useState } from "react";

/** Steps through `count` items while on screen, until someone picks one. Still for reduced motion. */
export function useAutoStep<T extends HTMLElement>(count: number, every: number) {
  const box = useRef<T>(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        window.clearInterval(timer);
        if (entries[entries.length - 1].isIntersecting) timer = window.setInterval(() => setActive((at) => (at + 1) % count), every);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [picked, count, every]);

  const pick = (at: number) => {
    setPicked(true);
    setActive(at);
  };
  return { box, active, pick };
}
