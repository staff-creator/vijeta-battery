export type BluePalette = {
  id: string;
  name: string;
  royal: string;
  deep: string;
  navy: string;
  navyDeep: string;
};

/**
 * Dark blue options for the team picker. Each one leans a clearly different
 * way (true navy, indigo, teal, grey, near-black) so they read apart on screen.
 * royal = main brand blue, deep = hover/pressed, navy + navyDeep = dark sections.
 */
export const bluePalettes: BluePalette[] = [
  { id: "current", name: "Current", royal: "#0f2a92", deep: "#0a1e6e", navy: "#0a1a57", navyDeep: "#071242" },
  { id: "classic-navy", name: "Classic navy", royal: "#1b2a5e", deep: "#131f47", navy: "#0f1838", navyDeep: "#0a1128" },
  { id: "deep-royal", name: "Deep royal", royal: "#16307c", deep: "#10245e", navy: "#0c1c4a", navyDeep: "#081436" },
  { id: "indigo", name: "Indigo", royal: "#2d2a70", deep: "#221f56", navy: "#1a1843", navyDeep: "#121031" },
  { id: "prussian", name: "Prussian (teal)", royal: "#0e3a5e", deep: "#0a2c48", navy: "#082238", navyDeep: "#051829" },
  { id: "slate", name: "Slate navy", royal: "#33405f", deep: "#263048", navy: "#1d2538", navyDeep: "#141a28" },
  { id: "midnight", name: "Midnight", royal: "#111a3a", deep: "#0c132b", navy: "#090f22", navyDeep: "#060a17" },
];
