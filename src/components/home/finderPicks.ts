/** What the finder may suggest. Every rule here follows src/lib; vehicles are never matched, only asked about. */

export type HomePick = { id: string; name: string; photo: string; line: string; href: string };

export type Suggestion = { title: string; line: string; href?: string; photo?: string };

export type Hours = "" | "3" | "5" | "unsure";
export type Room = "" | "yes" | "no" | "unsure";

/** 150 Ah lasts about 3 hours and comes tall or short; 225 Ah lasts about 5 and comes only in the tall, 47 cm case. */
export function suggestHome(picks: HomePick[], hours: Hours, room: Room): Suggestion | null {
  const pick = (id: string): Suggestion | null => {
    const found = picks.find((item) => item.id === id);
    return found ? { title: found.name, line: found.line, href: found.href, photo: found.photo } : null;
  };

  if (hours === "5" && room === "no") {
    return {
      title: "No exact match",
      line: "Our 5 hour battery is 47 cm tall. The short one lasts about 3 hours. Ask us and we’ll help you choose.",
    };
  }
  if (room === "no") return pick("150ah-short");
  if (hours === "3" && room === "yes") return pick("150ah");
  if (hours === "5" && room === "yes") return pick("225ah");
  if (hours === "3" && room === "unsure") {
    return { title: "150 Ah, tall or short", line: "Both last about 3 hours at 300 W. We’ll help you check the height." };
  }
  if (hours === "5" && room === "unsure") {
    return { title: "225 Ah tall, if it fits", line: "About 5 hours at 300 W. It needs 47 cm of height, so measure first." };
  }
  return null;
}

/** Reads a capacity such as "200 Ah" out of what they typed, or the word charger. */
export function suggestIndustry(text: string): Suggestion | null {
  if (/lithium/i.test(text)) return null;
  if (/\bchargers?\b/i.test(text)) {
    return {
      title: "30 V, 10 A charger",
      line: "Only for 15-cell lead acid banks. For another voltage, ask us.",
      href: "/chargers",
    };
  }
  const ah = Number(text.replace(/(\d),(?=\d)/g, "$1").match(/(\d+(?:\.\d+)?)\s*ah\b/i)?.[1]);
  if (ah === 200) {
    return { title: "SAN 200", line: "A 200 Ah, 2 V tubular cell in a clear container.", href: "/products/san-200" };
  }
  if (ah >= 100 && ah <= 1000) {
    return {
      title: "SAN cells, 100 to 1000 Ah",
      line: "2 V tubular cells in clear containers, joined to make your bank.",
      href: "/products/tbs-san-cell",
    };
  }
  return null;
}
