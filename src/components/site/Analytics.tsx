"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

const id = "G-Z66CLNHMMH";
const liveHosts = ["vijetabatteries.com", "www.vijetabatteries.com"];

/** Google Analytics, on the live site only, so visits to dev and localhost are not counted. */
export function Analytics() {
  useEffect(() => {
    if (!liveHosts.includes(window.location.hostname)) return;

    const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    if (!w.gtag) {
      const layer = (w.dataLayer ??= []);
      // Google's script only reads the real `arguments` object, not an array.
      w.gtag = function () {
        // eslint-disable-next-line prefer-rest-params
        layer.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", id);
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
      document.head.appendChild(script);
    }

    // WhatsApp links carry the customer's message, so only the kind of tap is sent, never the link.
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp_click");
      else if (href.startsWith("tel:")) track("call_click");
      else if (href.startsWith("mailto:")) track("email_click");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
