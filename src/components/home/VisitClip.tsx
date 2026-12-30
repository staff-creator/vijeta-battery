"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./Visit.module.css";

/** Silent background footage. Loads only when close, and stays a photo for reduced motion or data saver. */
export function VisitClip() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[entries.length - 1].isIntersecting) return el.pause();
        if (!el.getAttribute("src")) el.src = "/our-work/hero-v2.mp4";
        el.muted = true;
        el.play().catch(() => {});
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div data-tiles="" aria-hidden="true" className={styles.clip}>
      <Image src="/our-work/hero-poster-v2.jpg" alt="" fill sizes="(max-width: 1023px) 180vw, 100vw" className="object-cover" />
      <video ref={video} muted loop playsInline preload="none" />
    </div>
  );
}
