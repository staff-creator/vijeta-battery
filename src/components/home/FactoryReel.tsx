"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Clip } from "@/components/page/Clip";

type Item = { src?: string; poster: string; caption: string; focus: string; alt?: string };

/** Nothing here appears elsewhere on the home page. */
const items: Item[] = [
  { src: "/home/factory.mp4", poster: "/home/factory.jpg", caption: "Cells put together by hand", focus: "68% 50%" },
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

  // Already gliding before the section scrolls into view; it turns round at each
  // end and hands over for good once someone touches or drags it.
  useEffect(() => {
    const el = reel.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const speed = 55; // px per second
    let frame = 0;
    let last = 0;
    let position = 0;
    let direction = 1;
    let paused = false;

    const glide = (now: number) => {
      const elapsed = Math.min(now - last, 50) / 1000;
      last = now;
      if (!paused) {
        const end = el.scrollWidth - el.clientWidth;
        position += direction * speed * elapsed;
        if (position >= end) direction = -1;
        if (position <= 0) direction = 1;
        position = Math.max(0, Math.min(end, position));
        el.scrollLeft = position;
      }
      frame = requestAnimationFrame(glide);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        position = el.scrollLeft;
        last = performance.now();
        frame = requestAnimationFrame(glide);
      },
      { rootMargin: "400px 0px" },
    );

    // Only a mouse that really moves pauses it, not one the page scrolls under.
    const hover = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && (event.movementX || event.movementY)) paused = true;
    };
    const leave = () => {
      position = el.scrollLeft;
      paused = false;
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.style.removeProperty("scroll-snap-type");
    };
    const sideways = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stop();
    };
    // A tap or a sideways swipe takes over; swiping past it down the page doesn't.
    let startX = 0;
    const touch = (event: TouchEvent) => (startX = event.touches[0].clientX);
    const swipe = (event: TouchEvent) => {
      if (Math.abs(event.touches[0].clientX - startX) > 12) stop();
    };
    const takeover = ["click", "mousedown", "focusin", "keydown"];

    el.style.scrollSnapType = "none";
    observer.observe(el);
    el.addEventListener("pointermove", hover);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("wheel", sideways, { passive: true });
    el.addEventListener("touchstart", touch, { passive: true });
    el.addEventListener("touchmove", swipe, { passive: true });
    takeover.forEach((type) => el.addEventListener(type, stop));
    return () => {
      stop();
      el.removeEventListener("pointermove", hover);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("wheel", sideways);
      el.removeEventListener("touchstart", touch);
      el.removeEventListener("touchmove", swipe);
      takeover.forEach((type) => el.removeEventListener(type, stop));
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
