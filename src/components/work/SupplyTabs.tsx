"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { h3, textLink } from "@/components/page/kit";

/** Buyer names come from clientGroups in heritage.ts. State boards are on the map instead. */
const groups = [
  {
    id: "power",
    label: "Power",
    use: "Backup for power plants and substations",
    names: ["NTPC", "POWERGRID", "Tata Power", "Torrent Power", "Adani Power", "Reliance Power", "L&T Power"],
    product: { name: "SAN 100", href: "/products/tbs-san-cell", src: "/home/range/san-100.webp", alt: "Vijeta SAN 100 cell from the front" },
  },
  {
    id: "industry",
    label: "Industry",
    use: "Backup for UPS systems and process plants",
    names: ["Reliance Industries", "Crompton Greaves", "Punj Lloyd", "Offshore Infrastructure", "Nilshikkha Infrastructure"],
    product: { name: "SAN 100", href: "/products/tbs-san-cell", src: "/home/range/san-100-terminals.webp", alt: "Vijeta SAN 100 cell showing its red and blue terminals" },
  },
  {
    id: "telecom",
    label: "Telecom",
    use: "Backup for phone towers",
    names: ["Airtel", "BSNL", "Vodafone", "Idea"],
    product: { name: "SAN 100", href: "/products/tbs-san-cell", src: "/home/range/san-100-angle.webp", alt: "Vijeta SAN 100 cell seen from an angle" },
  },
];

export function SupplyTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = groups[active];

  const move = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + groups.length) % groups.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-8 lg:mt-12">
      <div role="tablist" aria-label="Kinds of buyer" onKeyDown={move} className="grid grid-cols-3 gap-2 sm:inline-grid sm:gap-3">
        {groups.map((item, at) => (
          <button
            key={item.id}
            ref={(el) => { tabs.current[at] = el; }}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-selected={at === active}
            aria-controls="supply-panel"
            tabIndex={at === active ? 0 : -1}
            onClick={() => setActive(at)}
            className={`min-h-12 rounded-[8px] px-4 text-[1.0625rem] font-semibold sm:px-8 ${at === active ? "bg-sun text-night" : "bg-mist text-ink hover:bg-lift"}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="supply-panel"
        aria-labelledby={`tab-${group.id}`}
        className="mt-4 grid gap-8 rounded-[16px] bg-mist p-6 sm:p-10 lg:min-h-[30rem] lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-16 lg:p-14"
      >
        <div>
          <p className="text-[1.125rem] text-ink/75 lg:text-[1.25rem]">{group.use}</p>
          <ul data-own-motion="" className="mt-4 flex flex-wrap gap-x-7 gap-y-1.5 lg:gap-x-10 lg:gap-y-3">
            {group.names.map((name) => (
              <li key={name} className="font-display text-[clamp(1.625rem,3.4vw,2.875rem)] font-bold leading-[1.1]">
                {name}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-6 lg:flex-col lg:gap-5">
          <span className="relative block h-44 w-28 shrink-0 lg:h-72 lg:w-full">
            <Image src={group.product.src} alt={group.product.alt} fill sizes="(max-width: 1024px) 112px, 360px" className="object-contain" />
          </span>
          <div className="lg:text-center">
            <p className="text-[1.0625rem] text-ink/75">What we make for this</p>
            <p className={h3}>{group.product.name}</p>
            <Link href={group.product.href} className={textLink}>
              See the sizes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
