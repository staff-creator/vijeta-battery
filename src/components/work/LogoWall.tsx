import Image from "next/image";
import { h3 } from "@/components/page/kit";
import adani from "../../../public/clients/adani.png";
import airtel from "../../../public/clients/airtel.png";
import bsnl from "../../../public/clients/bsnl.png";
import crompton from "../../../public/clients/crompton-greaves.png";
import idea from "../../../public/clients/idea.png";
import larsen from "../../../public/clients/larsen-toubro.png";
import mpez from "../../../public/clients/mpez.png";
import ntpc from "../../../public/clients/ntpc.png";
import powergrid from "../../../public/clients/powergrid.png";
import punj from "../../../public/clients/punj-lloyd.png";
import reliance from "../../../public/clients/reliance-industries.png";
import reliancePower from "../../../public/clients/reliance-power.png";
import tata from "../../../public/clients/tata-power.png";
import torrent from "../../../public/clients/torrent-power.png";
import vodafone from "../../../public/clients/vodafone.png";

/** Buyer names come from clientGroups in heritage.ts. `also` holds the ones we have no logo for. */
const groups = [
  {
    title: "Power",
    use: "Plants and substations",
    logos: [
      { name: "NTPC", src: ntpc },
      { name: "POWERGRID", src: powergrid },
      { name: "Tata Power", src: tata },
      { name: "Adani Power", src: adani },
      { name: "Torrent Power", src: torrent },
      { name: "Reliance Power", src: reliancePower },
      { name: "L&T Power", src: larsen },
      { name: "MP Poorv Kshetra Vidyut", src: mpez },
    ],
    also: [],
  },
  {
    title: "Industry",
    use: "Factories and big projects",
    logos: [
      { name: "Reliance Industries", src: reliance },
      { name: "Crompton Greaves", src: crompton },
      { name: "Punj Lloyd", src: punj },
    ],
    also: ["Offshore Infrastructure", "Nilshikkha Infrastructure"],
  },
  {
    title: "Telecom",
    use: "Phone towers",
    logos: [
      { name: "Airtel", src: airtel },
      { name: "BSNL", src: bsnl },
      { name: "Vodafone", src: vodafone },
      { name: "Idea", src: idea },
    ],
    also: [],
  },
];

export function LogoWall() {
  return (
    <div className="mt-8 grid gap-10 lg:mt-12 lg:gap-14">
      {groups.map((group) => (
        <div key={group.title} className="grid gap-4 lg:grid-cols-[14rem_1fr] lg:gap-10">
          <div>
            <h3 className={h3}>{group.title}</h3>
            <p className="mt-1 text-[1.0625rem] text-ink/75">{group.use}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
            {group.logos.map((logo) => (
              <li key={logo.name}>
                <span className="grid h-28 place-items-center rounded-[14px] bg-white p-4 lg:h-36 lg:p-6">
                  <Image src={logo.src} alt="" sizes="200px" className="max-h-16 w-auto max-w-[82%] object-contain lg:max-h-[5.25rem]" />
                </span>
                <span className="mt-2 block text-center text-[1rem] leading-tight text-ink/80">{logo.name}</span>
              </li>
            ))}
            {group.also.length > 0 && (
              <li className="grid h-28 content-center gap-2 rounded-[14px] bg-mist p-4 text-center font-semibold leading-tight lg:h-36 lg:text-[1.125rem]">
                {group.also.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </li>
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
