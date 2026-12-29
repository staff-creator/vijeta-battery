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
};

export const bluePalettes: BluePalette[] = [
  { id: "current", name: "Current navy blue", royal: "#0f2a92", deep: "#0a1e6e", navy: "#0a1a57", navyDeep: "#071242" },
  { id: "admiral", name: "Admiral", royal: "#253065", deep: "#19224d", navy: "#181f44", navyDeep: "#121836" },
  { id: "admiral-deep", name: "Deep admiral", royal: "#212c5c", deep: "#161e43", navy: "#141b3b", navyDeep: "#0e142c" },
  { id: "ink-indigo", name: "Ink indigo", royal: "#222c62", deep: "#171f4a", navy: "#161c41", navyDeep: "#101532" },
  { id: "regal-ink", name: "Regal ink", royal: "#242a5c", deep: "#181d44", navy: "#161a3c", navyDeep: "#10132d" },
  { id: "ink", name: "Ink", royal: "#1d2a5d", deep: "#131d44", navy: "#121a3b", navyDeep: "#0c132c" },
  { id: "oxford", name: "Oxford", royal: "#1c2b54", deep: "#121d3b", navy: "#101932", navyDeep: "#0b1123" },
];
