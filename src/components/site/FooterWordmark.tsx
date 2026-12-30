"use client";

import { useEffect, useRef } from "react";

/**
 * Supplied VIJETA wordmark video, shown compact and blended into the footer.
 * The video's dark navy background is toned down with a CSS filter so it
 * matches the footer colour, and an edge mask removes any hard boundary.
 * No re-encode: the original pixels of the letters and wave stay untouched.
 */
const EDGE_MASK =
  "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%)";

export function FooterWordmark() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // The file only downloads once the footer is close; phones get a lighter copy.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        if (!video.getAttribute("src")) {
          const phone = window.matchMedia("(max-width: 639px)").matches;
          video.src = phone ? "/videos/vijeta-footer-phone.mp4" : "/videos/vijeta-footer.mp4";
        }
        video.play().catch(() => {});
      },
      { rootMargin: "300px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-hidden="true" className="select-none pb-6 pt-10">
      <div
        className="relative mx-auto w-full"
        style={{ aspectRatio: "1920 / 530", mixBlendMode: "screen" }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            filter: "brightness(0.7) contrast(1.25)",
            maskImage: EDGE_MASK,
            WebkitMaskImage: EDGE_MASK,
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
          poster="/videos/vijeta-footer-poster.jpg"
          width={1920}
          height={1080}
          muted
          loop
          playsInline
          preload="none"
        />
      </div>
    </div>
  );
}
