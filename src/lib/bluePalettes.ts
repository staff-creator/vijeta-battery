/**
 * Blue options for the team to compare. Open any page with ?blue on the end
 * to show the picker; the choice applies instantly and is kept in this browser.
 * Each option carries its own navy (dark sections) so the two stay one family.
 */
export type BluePalette = {
  id: string;
  name: string;
  royal: string;
  deep: string;
  navy: string;
  navyDeep: string;
  group: "current" | "brighter" | "darker";
};

export const bluePalettes: BluePalette[] = [
  { id: "current", name: "Current navy blue", royal: "#0f2a92", deep: "#0a1e6e", navy: "#0a1a57", navyDeep: "#071242", group: "current" },
  { id: "bright-admiral", name: "Bright admiral", royal: "#29367a", deep: "#1c275e", navy: "#161e46", navyDeep: "#101737", group: "brighter" },
  { id: "lapis", name: "Lapis", royal: "#273b8b", deep: "#1c2c6e", navy: "#162355", navyDeep: "#111c45", group: "brighter" },
  { id: "marine", name: "Marine", royal: "#243f89", deep: "#192f6b", navy: "#142552", navyDeep: "#101d42", group: "brighter" },
  { id: "royal-ink", name: "Royal ink", royal: "#2b3b91", deep: "#1f2c75", navy: "#1a245b", navyDeep: "#141d4d", group: "brighter" },
  { id: "cobalt-ink", name: "Cobalt ink", royal: "#234795", deep: "#183677", navy: "#142b5c", navyDeep: "#10234c", group: "brighter" },
  { id: "heritage", name: "Heritage blue", royal: "#304897", deep: "#23377b", navy: "#1d2d62", navyDeep: "#182654", group: "brighter" },
  { id: "admiral", name: "Admiral", royal: "#253065", deep: "#182049", navy: "#111731", navyDeep: "#0b0f22", group: "darker" },
  { id: "admiral-deep", name: "Deep admiral", royal: "#212c5c", deep: "#161e43", navy: "#141b3b", navyDeep: "#0e142c", group: "darker" },
  { id: "ink-indigo", name: "Ink indigo", royal: "#222c62", deep: "#171f4a", navy: "#161c41", navyDeep: "#101532", group: "darker" },
  { id: "regal-ink", name: "Regal ink", royal: "#242a5c", deep: "#181d44", navy: "#161a3c", navyDeep: "#10132d", group: "darker" },
  { id: "ink", name: "Ink", royal: "#1d2a5d", deep: "#131d44", navy: "#121a3b", navyDeep: "#0c132c", group: "darker" },
  { id: "oxford", name: "Oxford", royal: "#1c2b54", deep: "#121d3b", navy: "#101932", navyDeep: "#0b1123", group: "darker" },
];
