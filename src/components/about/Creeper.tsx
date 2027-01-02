"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import styles from "./Journey.module.css";

type Plant = { width: number; height: number; d: string };

/** Samples a little way along the stem, so a depth on the page can be turned into a length of stem. */
const STEPS = 240;

/** A line that runs down the page as you scroll, swinging towards each year. */
export function Creeper({ track }: { track: RefObject<HTMLDivElement | null> }) {
  const stem = useRef<SVGPathElement>(null);
  const [plant, setPlant] = useState<Plant | null>(null);

  // Draw the stem through the years, wherever the layout has put them.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const draw = () => {
      const box = el.getBoundingClientRect();
      const wide = window.innerWidth >= 1024;
      const middle = wide ? box.width / 2 : 14;
      const sway = wide ? 58 : 9;
      const years = [...el.querySelectorAll<HTMLElement>("[data-year]")].map((year) => {
        const place = year.getBoundingClientRect();
        return place.top - box.top + place.height / 2;
      });
      const points: [number, number][] = [[middle, 0]];
      years.forEach((y, index) => {
        const side = index % 2 ? 1 : -1;
        const next = years[index + 1] ?? box.height;
        points.push([middle + side * sway, y]);
        points.push([middle - side * sway * 0.55, y + (next - y) * 0.36]);
        points.push([middle + side * sway * 0.45, y + (next - y) * 0.68]);
      });
      points.push([middle, box.height]);
      const d = points.reduce((path, [x, y], index) => {
        if (!index) return `M${x} ${y}`;
        const [px, py] = points[index - 1];
        const bend = (y - py) / 2;
        return `${path}C${px} ${py + bend} ${x} ${y - bend} ${x} ${y}`;
      }, "");
      setPlant({ width: box.width, height: box.height, d });
    };
    const resize = new ResizeObserver(draw);
    resize.observe(el);
    return () => resize.disconnect();
  }, [track]);

  // Grow it with the scroll. What has grown stays grown.
  useEffect(() => {
    const el = track.current;
    const path = stem.current;
    if (!el || !path || !plant) return;
    const total = path.getTotalLength();
    const depth = Array.from({ length: STEPS + 1 }, (_, step) => path.getPointAtLength((total * step) / STEPS).y);
    const years = [...el.querySelectorAll<HTMLElement>("[data-year]")];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let grown = Number(path.dataset.grown ?? 0);
    let frame = 0;

    const show = () => {
      path.dataset.grown = String(grown);
      path.style.strokeDashoffset = String(1 - grown);
      const tip = path.getPointAtLength(total * grown).y;
      const top = el.getBoundingClientRect().top;
      years.forEach((year) => {
        const place = year.getBoundingClientRect();
        if (place.top - top + place.height / 2 <= tip + 4) year.dataset.on = "true";
      });
    };
    const grow = () => {
      frame = 0;
      // At the very end of the page it always finishes, however tall the screen.
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      const line = end ? Infinity : window.innerHeight * 0.66 - el.getBoundingClientRect().top;
      let step = depth.findIndex((y) => y >= line);
      if (step < 0) step = STEPS;
      const goal = calm ? 1 : Math.max(grown, line <= 0 ? 0 : step / STEPS);
      if (goal === grown) return;
      const left = goal - grown;
      grown = calm || left < 0.0015 ? goal : grown + left * 0.2;
      show();
      if (grown < goal) queue();
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(grow);
    };
    show();
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
    };
  }, [plant, track]);

  if (!plant) return null;
  return (
    <svg aria-hidden="true" width={plant.width} height={plant.height} viewBox={`0 0 ${plant.width} ${plant.height}`} className={styles.creeper}>
      <path ref={stem} d={plant.d} pathLength={1} className={styles.stem} />
    </svg>
  );
}
