type Gtag = (...args: unknown[]) => void;

/** Counts an action in Google Analytics. Never pass names, numbers or message text. Does nothing off the live site. */
export function track(event: string, details: Record<string, string> = {}) {
  (window as unknown as { gtag?: Gtag }).gtag?.("event", event, details);
}
