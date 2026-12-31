"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = { src: string; poster: string; label: string; focus?: string; className?: string; sizes?: string; priority?: boolean };

/** Nothing but the poster downloads until the clip is mostly on screen. */
export function Clip({ src, poster, label, focus = "50% 50%", className = "", sizes = "100vw", priority = false }: Props) {
  const card = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [auto, setAuto] = useState(false);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        setAuto(!saver && !calm);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const playing = visible && (choice ?? auto);
  const mounted = loaded || playing;

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (playing) {
      el.muted = true;
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [playing, mounted]);

  return (
    <button
      ref={card}
      type="button"
      onClick={() => setChoice(!playing)}
      aria-label={`${playing ? "Pause" : "Play"} clip: ${label}`}
      className={`block w-full overflow-hidden bg-ink/10 ${className}`}
    >
      <Image src={poster} alt="" fill priority={priority} sizes={sizes} className="object-cover" style={{ objectPosition: focus }} />
      {mounted && (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          onLoadedData={() => setLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover ${loaded ? "" : "opacity-0"}`}
          style={{ objectPosition: focus }}
        />
      )}
      <span aria-hidden="true" className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-paper text-ink">
        <svg viewBox="0 0 20 20" className="h-5 w-5 fill-current">
          {playing ? <path d="M5 3h4v14H5zM11 3h4v14h-4z" /> : <path d="M6 3l11 7-11 7z" />}
        </svg>
      </span>
    </button>
  );
}
