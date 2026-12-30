"use client";

import { useEffect, useRef } from "react";
import styles from "./Footer.module.css";

/**
 * Supplied VIJETA wordmark clip: factory footage inside the letters. The CSS
 * drops its near-black backdrop to pure black, and screen blending then makes
 * that black vanish into whatever footer colour is set.
 */
export function FooterWordmark() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let near = false;

    // The one place that decides between playing and paused, so a missed or late event can always be put right.
    const sync = () => {
      if (!near || calm.matches || saver || document.hidden) {
        video.pause();
        return;
      }
      // The file only downloads once the footer is close; phones get a lighter copy.
      if (!video.getAttribute("src")) {
        const phone = window.matchMedia("(max-width: 639px)").matches;
        video.src = phone ? "/videos/vijeta-footer-phone.mp4" : "/videos/vijeta-footer.mp4";
      }
      video.muted = true;
      // If the browser refuses, the poster or the last frame stays up.
      if (video.paused) video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // A busy page can deliver "left" and "came back" in one batch. Only the last one is true now.
        near = entries[entries.length - 1].isIntersecting;
        sync();
      },
      { rootMargin: "300px" },
    );
    observer.observe(video);

    // Autoplay can be refused until the visitor touches the page, so a tap tries again.
    const onTap = () => {
      if (near) sync();
    };
    video.addEventListener("canplay", sync);
    calm.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
    document.addEventListener("pointerup", onTap, { passive: true });
    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", sync);
      calm.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("pointerup", onTap);
      video.pause();
    };
  }, []);

  return (
    <div aria-hidden="true" className={styles.wordmark}>
      <video
        ref={videoRef}
        className={styles.letters}
        poster="/videos/vijeta-footer-poster.jpg"
        width={1920}
        height={1080}
        muted
        loop
        playsInline
        preload="none"
      />
    </div>
  );
}
