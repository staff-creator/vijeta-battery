"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

const alt = "Workers building battery cells on the Vijeta factory floor in Indore";

/** Poster paints first (its own crop on phones); the clip fades over it once it can play. */
export function HeroFootage() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const wanted = useRef(false);

  const play = () => {
    const el = video.current;
    if (!el) return;
    if (!el.getAttribute("src")) {
      el.src = window.matchMedia("(max-width: 639px)").matches ? "/home/factory-phone.mp4" : "/home/factory.mp4";
    }
    el.play().catch(() => {});
  };

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    wanted.current = !saver && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && wanted.current) play();
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const common = { alt, sizes: "100vw", loading: "eager" as const, fetchPriority: "high" as const };
  const { props: wide } = getImageProps({ ...common, src: "/home/factory.jpg", width: 1280, height: 720 });
  const { props: phone } = getImageProps({ ...common, src: "/home/factory-phone.jpg", width: 800, height: 720 });

  return (
    <>
      <picture>
        <source media="(max-width: 639px)" srcSet={phone.srcSet} sizes="100vw" />
        <img {...wide} alt={alt} className="absolute inset-0 h-full w-full object-cover object-[50%_60%] max-sm:[@media(max-height:700px)]:object-[50%_24%] sm:object-[72%_60%] lg:object-[50%_60%]" />
      </picture>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => {
          setReady(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover object-[50%_60%] max-sm:[@media(max-height:700px)]:object-[50%_24%] sm:object-[72%_60%] lg:object-[50%_60%] ${ready ? "" : "opacity-0"}`}
      />
      <button
        type="button"
        aria-label={playing ? "Pause video" : "Play video"}
        onClick={() => {
          wanted.current = !playing;
          if (playing) video.current?.pause();
          else play();
        }}
        className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white text-ink sm:right-6 sm:top-6"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5 fill-current">
          {playing ? <path d="M5 3h4v14H5zM11 3h4v14h-4z" /> : <path d="M6 3l11 7-11 7z" />}
        </svg>
      </button>
    </>
  );
}
