"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { tenderSteps } from "@/lib/heritage";
import styles from "./OrderSteps.module.css";

/** One of our own factory clips per step, in the order of tenderSteps. Posters are their first frames. */
const clips = ["/home/plates.mp4", "/our-work/process-v2.mp4", "/our-work/production-v2.mp4", "/our-work/hero-v2.mp4", "/our-work/assembly-v2.mp4"];

/** Phones: each clip plays whole and uncropped, then the next step starts. Tap the film to pause it. */
export function OrderFilm() {
  const box = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const [paused, setPaused] = useState(false);
  const step = tenderSteps[active];

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => setNear(entries[entries.length - 1].isIntersecting), { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = film.current;
    if (!el) return;
    el.muted = true;
    if (paused) el.pause();
    else el.play().catch(() => {});
  }, [active, near, paused]);

  const go = (at: number) => {
    setPaused(false);
    setActive(at);
  };

  return (
    <div ref={box} className={styles.film}>
      <button type="button" aria-label={paused ? "Play the video" : "Pause the video"} onClick={() => setPaused(!paused)} className={styles.screen}>
        <Image src={`/our-work/step-${active + 1}.jpg`} alt="" fill sizes="100vw" />
        {near && <video key={active} ref={film} src={clips[active]} muted playsInline autoPlay onEnded={() => go((active + 1) % clips.length)} />}
      </button>
      <ol className={styles.picks}>
        {tenderSteps.map((item, at) => (
          <li key={item.title}>
            <button type="button" aria-label={`Step ${at + 1}: ${item.title}`} aria-pressed={at === active} onClick={() => go(at)}>
              {at + 1}
            </button>
          </li>
        ))}
      </ol>
      <div className={styles.told}>
        <h3>{step.title}</h3>
        <p>{step.copy}</p>
      </div>
    </div>
  );
}
