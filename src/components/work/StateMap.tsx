"use client";

import { useState } from "react";
import { h3 } from "@/components/page/kit";
import shapes from "./states.json";

/** Buyers from clientGroups in heritage.ts. Outlines: Natural Earth, public domain. */
const states: { name: keyof typeof shapes.states; buyers: string[] }[] = [
  { name: "Madhya Pradesh", buyers: ["Madhya Pradesh State Electricity Board", "MP Power Transmission", "MP Power Generating", "MP Poorv Kshetra Vidyut Vitaran"] },
  { name: "Chhattisgarh", buyers: ["Chhattisgarh State Power Distribution", "Chhattisgarh State Power Transmission"] },
  { name: "Rajasthan", buyers: ["Rajasthan State Electricity Board"] },
  { name: "Gujarat", buyers: ["Gujarat Energy Transmission Corporation"] },
  { name: "Maharashtra", buyers: ["Maharashtra State Electricity Board"] },
  { name: "Bihar", buyers: ["Bihar State Electricity Board"] },
];

export function StateMap() {
  const [active, setActive] = useState(0);
  const state = states[active];

  return (
    <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
      <svg viewBox={`-4 -4 ${shapes.width + 8} ${shapes.height + 8}`} aria-hidden="true" className="w-full">
        {states.map((item, at) => (
          <path
            key={item.name}
            d={shapes.states[item.name].path}
            onClick={() => setActive(at)}
            strokeWidth={2.5}
            strokeLinejoin="round"
            className={`cursor-pointer stroke-paper transition-colors duration-300 ${at === active ? "fill-sun" : "fill-fill hover:fill-fill-deep"}`}
          />
        ))}
        {states.map((item, at) => (
          <text
            key={item.name}
            x={shapes.states[item.name].at[0]}
            y={shapes.states[item.name].at[1]}
            textAnchor="middle"
            className={`pointer-events-none hidden font-semibold ${item.name === "Chhattisgarh" ? "text-[13px]" : "text-[17px]"} sm:block ${at === active ? "fill-night" : "fill-white"}`}
          >
            {item.name}
          </text>
        ))}
      </svg>
      <div>
        <div role="group" aria-label="States we supply" className="grid grid-cols-2 gap-2">
          {states.map((item, at) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={at === active}
              onClick={() => setActive(at)}
              className={`min-h-12 rounded-[8px] px-4 text-left text-[1.0625rem] font-semibold ${at === active ? "bg-sun text-night" : "bg-mist hover:bg-lift"}`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-7 lg:min-h-[13rem]">
          <h3 className={h3}>{state.name}</h3>
          <ul data-own-motion="" className="mt-2">
            {state.buyers.map((buyer) => (
              <li key={buyer} className="border-t border-ink/15 py-3 text-[1.0625rem] first:border-0">
                {buyer}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
