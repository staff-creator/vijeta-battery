"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Clip } from "@/components/page/Clip";

type Item = { src?: string; poster: string; caption: string; focus: string; alt?: string };

/** Different footage from the hero, so nothing on the page plays twice. */
const items: Item[] = [
  { src: "/home/checking.mp4", poster: "/home/checking.jpg", caption: "Plates and separators going in", focus: "50% 50%" },
  {
    poster: "/our-work/machinery-sealmach.jpg",
    caption: "The press that seals the case",
    focus: "50% 45%",
    alt: "Battery sealing press on the Vijeta factory floor",
  },
  {
    poster: "/our-work/charger-bench.jpg",
    caption: "Charger wiring, done by hand",
    focus: "50% 40%",
    alt: "A Vijeta worker preparing charger wiring at the bench",
  },
  {
    poster: "/our-work/charger-power.jpg",
    caption: "Inside a finished charger",
    focus: "55% 50%",
    alt: "Transformer and wiring inside a Vijeta charger",
  },
  {
    poster: "/dispatch-packaging.jpg",
    caption: "Packed and ready to go",
    focus: "50% 50%",
    alt: "Stacked cartons ready for dispatch",
  },
];

const cardClass = "w-[78vw] max-w-[22rem] shrink-0 snap-center sm:w-[20rem] lg:w-[23rem] lg:max-w-none";

function PhotoCard({ item }: { item: Item }) {
  return (
    <li className={cardClass}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-ink/10">
        <Image
          src={item.poster}
          alt={item.alt ?? ""}
          fill
          sizes="(max-width: 640px) 110vw, 500px"
          className="object-cover"
          style={{ objectPosition: item.focus }}
        />
      </div>
      <p className="mt-3 text-[1.0625rem] font-semibold">{item.caption}</p>
    </li>
  );
}

function ClipCard({ clip }: { clip: Item & { src: string } }) {
  return (
    <li className={cardClass}>
      <Clip
        src={clip.src}
        poster={clip.poster}
        label={clip.caption}
        focus={clip.focus}
        sizes="(max-width: 640px) 140vw, 660px"
        className="relative aspect-[4/5] rounded-[12px]"
      />
      <p className="mt-3 text-[1.0625rem] font-semibold">{clip.caption}</p>
    </li>
  );
}

export function FactoryReel() {
  const reel = useRef<HTMLUListElement>(null);

  // Moves on by itself while it's on screen, until someone takes over.
  useEffect(() => {
    const el = reel.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    let hovered = false;
    const next = () => {
      if (!visible || hovered) return;
      const card = el.children[1] as HTMLElement;
      const step = card.offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
    };
    const timer = window.setInterval(next, 3200);
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.5 });
    observer.observe(el);
    const over = () => (hovered = true);
    const out = () => (hovered = false);
    const stop = () => window.clearInterval(timer);
    const sideways = (event: WheelEvent) => Math.abs(event.deltaX) > Math.abs(event.deltaY) && stop();
    el.addEventListener("mouseenter", over);
    el.addEventListener("mouseleave", out);
    el.addEventListener("wheel", sideways, { passive: true });
    for (const type of ["touchstart", "mousedown", "focusin", "keydown"]) el.addEventListener(type, stop, { passive: true });
    return () => {
      stop();
      observer.disconnect();
      el.removeEventListener("mouseenter", over);
      el.removeEventListener("mouseleave", out);
      el.removeEventListener("wheel", sideways);
      for (const type of ["touchstart", "mousedown", "focusin", "keydown"]) el.removeEventListener(type, stop);
    };
  }, []);

  return (
    <ul
      ref={reel}
      data-own-motion=""
      data-lenis-prevent-touch
      aria-label="Clips and photos from the factory floor"
      tabIndex={0}
      className="factory-reel no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 sm:gap-5"
    >
      {items.map((item) =>
        item.src ? <ClipCard key={item.poster} clip={{ ...item, src: item.src }} /> : <PhotoCard key={item.poster} item={item} />,
      )}
    </ul>
  );
}
