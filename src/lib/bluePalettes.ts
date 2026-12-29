/**
 * Blue options for the team to compare. Open any page with ?blue on the end
 * to show the picker; the choice applies instantly and is kept in this browser.
 */
export type BluePalette = { id: string; name: string; royal: string; deep: string };

export const bluePalettes: BluePalette[] = [
  { id: "current", name: "Current navy blue", royal: "#0f2a92", deep: "#0a1e6e" },
  { id: "royal", name: "Bright royal", royal: "#1436c8", deep: "#0e2797" },
  { id: "cobalt", name: "Cobalt", royal: "#0047ab", deep: "#00337d" },
  { id: "indigo", name: "Indigo navy", royal: "#1f2a7a", deep: "#151d58" },
  { id: "deep-navy", name: "Deep navy", royal: "#0c1f5e", deep: "#081543" },
  { id: "sapphire", name: "Sapphire", royal: "#0f52ba", deep: "#0b3d8c" },
  { id: "ocean", name: "Ocean blue", royal: "#1565c0", deep: "#0d4a91" },
  { id: "midnight", name: "Midnight", royal: "#191970", deep: "#111150" },
  { id: "prussian", name: "Prussian blue", royal: "#003153", deep: "#00223a" },
  { id: "steel", name: "Steel blue", royal: "#1e4d8c", deep: "#153866" },
];
