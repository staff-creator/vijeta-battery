"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const settle = "cubic-bezier(0.16, 1, 0.3, 1)";
const wipe = "cubic-bezier(0.7, 0, 0.2, 1)";

type ViewTimelineClass = new (options: { subject: Element }) => AnimationTimeline;
type Move = { on: Element; frames: Keyframe[]; duration: number; easing: string; delay?: number };

const moves = {
  band: (el: HTMLElement): Move[] => [
    { on: el, frames: [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], duration: 1000, easing: wipe },
  ],
  title: (el: HTMLElement): Move[] => [
    {
      on: el,
      frames: [
        { clipPath: "inset(0 0 100% 0)", transform: "translateY(0.7em)" },
        { clipPath: "inset(-0.1em -0.1em -0.2em -0.1em)", transform: "none" },
      ],
      duration: 900,
      easing: settle,
    },
  ],
  item: (el: HTMLElement): Move[] => {
    const delay = (Array.prototype.indexOf.call(el.parentElement?.children ?? [], el) % 6) * 80;
    const list: Move[] = [
      { on: el, frames: [{ opacity: 0, transform: "translateX(3rem)" }, { opacity: 1, transform: "none" }], duration: 800, easing: settle, delay },
    ];
    // The finder's vehicles drive in behind their tiles.
    const vehicle = el.querySelector(".ride img");
    if (vehicle) {
      list.push({ on: vehicle, frames: [{ transform: "translateX(-130%)" }, { transform: "none" }], duration: 1300, easing: settle, delay: delay + 150 });
    }
    return list;
  },
  photo: (el: HTMLElement): Move[] => [
    { on: el, frames: [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }], duration: 1100, easing: wipe },
    ...[...el.querySelectorAll(":scope > img")].map((on) => ({ on, frames: [{ scale: "1.3" }, { scale: "1" }], duration: 1700, easing: settle })),
  ],
};

/** Phones scroll in fast flicks, so nothing is ever hidden there: things only slide the last bit into place. */
const phoneMoves: typeof moves = {
  band: () => [],
  title: (el) => [{ on: el, frames: [{ transform: "translateY(0.6em)" }, { transform: "none" }], duration: 700, easing: settle }],
  item: (el) => [{ on: el, frames: [{ transform: "translateY(1.5rem)" }, { transform: "none" }], duration: 600, easing: settle }],
  photo: (el) => moves.photo(el).slice(1),
};

type Kind = keyof typeof moves;

const targets: [Kind, string][] = [
  ["band", "main [data-band]"],
  ["title", "main h2"],
  ["item", "main ol:not([data-own-motion]) > li, main ul:not([data-own-motion]) > li, main dl > div, main article"],
];

/**
 * One scroll choreography for every page. It uses the Web Animations API, so
 * the markup React owns is never touched. Only things still below the fold are
 * held back; with no JavaScript or reduced motion the page is simply complete.
 */
export function SiteMotion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const set = window.matchMedia("(max-width: 639px)").matches ? phoneMoves : moves;
    const waiting = new Map<HTMLElement, Animation[]>();
    const running = new Set<Animation>();
    const known = new WeakSet<Element>();

    const reveal = () => {
      if (!waiting.size) return;
      const line = window.innerHeight * 0.9;
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      for (const [el, animations] of waiting) {
        if (!el.isConnected || bottom || el.getBoundingClientRect().top < line) {
          waiting.delete(el);
          animations.forEach((animation) => animation.play());
        }
      }
    };

    const hold = (el: HTMLElement, kind: Kind) => {
      if (known.has(el)) return;
      known.add(el);
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
      for (let up = el.parentElement; up; up = up.parentElement) if (waiting.has(up)) return;
      waiting.set(
        el,
        set[kind](el).map(({ on, frames, ...timing }) => {
          const animation = on.animate(frames, { ...timing, fill: "backwards" });
          animation.pause();
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
          return animation;
        }),
      );
    };

    const drift = (frame: HTMLElement, img: HTMLElement) => {
      if (known.has(img) || !("ViewTimeline" in window)) return;
      known.add(img);
      if (frame.closest(".factory-reel, .hero-push, [data-still]") || frame.offsetWidth < window.innerWidth * 0.45) return;
      // Drift needs a frame that crops, or the photo would spill out of it.
      if (getComputedStyle(frame).overflowX === "visible") return;
      const Timeline = (window as unknown as { ViewTimeline: ViewTimelineClass }).ViewTimeline;
      running.add(
        img.animate([{ transform: "scale(1.14) translateY(-5%)" }, { transform: "scale(1.14) translateY(5%)" }], {
          fill: "both",
          timeline: new Timeline({ subject: frame }),
        }),
      );
    };

    const scan = () => {
      for (const [kind, selector] of targets) {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => hold(el, kind));
      }
      document.querySelectorAll<HTMLElement>('main img[data-nimg="fill"]').forEach((img) => {
        const frame = img.parentElement;
        if (!frame || frame.closest("[data-tiles]")) return;
        drift(frame, img);
        hold(frame, "photo");
      });
      reveal();
    };

    let frame = 0;
    const rescan = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    };
    // Never tied to a frame being drawn: on a struggling phone those can stall,
    // and content must not stay hidden. The timer is the safety net.
    const safety = window.setInterval(reveal, 400);
    rescan();
    const changes = new MutationObserver(rescan);
    changes.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", reveal);

    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(safety);
      changes.disconnect();
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", reveal);
      running.forEach((animation) => animation.cancel());
    };
  }, [path]);

  return null;
}
