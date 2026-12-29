"use client";

import { useEffect, useState } from "react";
import { bluePalettes } from "@/lib/bluePalettes";

const KEY = "vj-blue";
const SHOW_KEY = "vj-blue-picker";

/**
 * Team-review bar: a row of blue options pinned to the top of the page.
 * Hidden unless the site was opened with ?blue (then it stays on while
 * browsing, until "Close" is pressed). Picking an option recolours the page instantly.
 */
export function BluePicker() {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState("current");

  useEffect(() => {
    try {
      if (new URLSearchParams(window.location.search).has("blue")) localStorage.setItem(SHOW_KEY, "1");
      setShow(localStorage.getItem(SHOW_KEY) === "1");
      setActive(localStorage.getItem(KEY) || "current");
    } catch {}
  }, []);

  // Push the fixed nav and the page down by the bar's height while it is shown.
  useEffect(() => {
    if (!show) return;
    const el = document.getElementById("vj-blue-bar");
    const apply = () => document.documentElement.style.setProperty("--vj-bar-h", `${el?.offsetHeight ?? 0}px`);
    apply();
    document.documentElement.classList.add("vj-has-bar");
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      document.documentElement.classList.remove("vj-has-bar");
    };
  }, [show]);

  if (!show) return null;

  // Swap the theme variables in place: every royal-blue surface updates at once.
  const pick = (id: string) => {
    const p = bluePalettes.find((x) => x.id === id);
    if (!p) return;
    const root = document.documentElement.style;
    root.setProperty("--color-royal", p.royal);
    root.setProperty("--color-royal-deep", p.deep);
    root.setProperty("--color-navy", p.navy);
    root.setProperty("--color-navy-deep", p.navyDeep);
    setActive(id);
    try {
      localStorage.setItem(KEY, id);
    } catch {}
  };

  const close = () => {
    try {
      localStorage.removeItem(SHOW_KEY);
    } catch {}
    const url = new URL(window.location.href);
    url.searchParams.delete("blue");
    window.location.replace(url.toString());
  };

  return (
    <div
      id="vj-blue-bar"
      role="region"
      aria-label="Blue options"
      className="fixed inset-x-0 top-0 z-[2147483646] flex flex-col items-center gap-1.5 border-b border-black/10 bg-white/95 px-3 py-2 text-[13px] text-ink shadow-[0_6px_20px_rgba(10,26,87,0.12)] backdrop-blur"
    >
      {(["brighter", "darker"] as const).map((group) => (
        <div key={group} className="flex w-full flex-wrap items-center justify-center gap-2">
          <span className="w-[92px] shrink-0 text-right font-semibold uppercase tracking-[0.14em] text-ink/55">
            {group === "brighter" ? "Brighter" : "Darker"}
          </span>
          {bluePalettes
            .filter((p) => p.group === group || (group === "brighter" && p.group === "current"))
            .map((p) => {
              const on = p.id === active;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => pick(p.id)}
                  aria-pressed={on}
                  className={`flex items-center gap-2 rounded-[4px] border px-3 py-1.5 font-semibold transition-colors ${
                    on ? "border-ink bg-ink text-white" : "border-black/15 bg-white hover:border-ink"
                  }`}
                >
                  <span aria-hidden="true" className="h-4 w-4 rounded-[3px] ring-1 ring-black/10" style={{ background: p.royal }} />
                  {p.name}
                  <span className={`font-normal ${on ? "text-white/60" : "text-ink/45"}`}>{p.royal}</span>
                </button>
              );
            })}
          {group === "darker" && (
      <button type="button" onClick={close} className="ml-1 rounded-[4px] px-2 py-1.5 text-ink/55 underline-offset-4 hover:underline">
        Close
      </button>
          )}
        </div>
      ))}
    </div>
  );
}
