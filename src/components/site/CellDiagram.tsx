type Highlight = "terminals" | "plates" | "case" | "all";

const BLUE = "var(--color-royal)";
const PALE = "#b9cbf3";
const GOLD = "var(--color-sun)";
const GREEN = "var(--color-leaf)";

/** Exploded battery: the chosen part takes full colour, the rest stay pale. */
export function CellDiagram({ highlight }: { highlight: Highlight }) {
  const on = (key: Highlight) => highlight === "all" || highlight === key;
  const tint = (key: Highlight, colour: string) => ({ fill: on(key) ? colour : PALE, transition: "fill 250ms ease" });
  const label = (key: Highlight) => ({
    fill: on(key) ? "#ffffff" : "#a9bbe2",
    fontWeight: on(key) ? 700 : 500,
    fontSize: 21,
  });
  const plates = Array.from({ length: 9 }, (_, index) => 44 + index * 23);

  return (
    <svg viewBox="0 0 400 430" role="img" aria-label="Battery taken apart: terminals, lid, plates and case" className="h-auto w-full">
      <g style={tint("terminals", GOLD)}>
        <rect x="62" y="8" width="34" height="36" rx="6" />
        <rect x="186" y="8" width="34" height="36" rx="6" />
      </g>
      <g style={tint("case", BLUE)}>
        <rect x="26" y="62" width="230" height="40" rx="8" />
      </g>
      <g fill="#fff">
        {[52, 86, 120, 154, 188, 222].map((x) => (
          <circle key={x} cx={x + 4} cy="82" r="7" />
        ))}
      </g>
      <g>
        <rect x="40" y="124" width="202" height="12" rx="4" style={tint("plates", BLUE)} />
        {plates.map((x, index) => (
          <rect key={x} x={x} y="140" width="13" height="104" rx="2" style={tint("plates", index % 2 ? GREEN : BLUE)} />
        ))}
      </g>
      <g style={tint("case", BLUE)}>
        <path fillRule="evenodd" d="M34 266h214a8 8 0 0 1 8 8v134a14 14 0 0 1-14 14H40a14 14 0 0 1-14-14V274a8 8 0 0 1 8-8Zm6 14v122a6 6 0 0 0 6 6h190a6 6 0 0 0 6-6V280Z" />
        <rect x="60" y="306" width="162" height="76" rx="6" />
      </g>
      <path d="M146 314l-26 36h18l-5 25 28-37h-18z" fill="#fff" />
      <text x="280" y="33" style={label("terminals")}>Terminals</text>
      <text x="280" y="89" style={label("case")}>Lid</text>
      <text x="280" y="198" style={label("plates")}>Plates</text>
      <text x="280" y="351" style={label("case")}>Case</text>
    </svg>
  );
}
