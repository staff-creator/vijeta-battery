"use client";

import { useEffect, useState } from "react";

/** For visitors on a computer, where a phone link rarely does anything. */
export function CopyNumber({ number, className = "" }: { number: string; className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(number);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">
        {state === "copied" ? "Number copied" : state === "failed" ? "Couldn’t copy" : "Copy the number"}
      </span>
    </button>
  );
}
