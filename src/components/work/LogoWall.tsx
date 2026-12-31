import Image from "next/image";
import airtel from "../../../public/clients/airtel.png";
import bsnl from "../../../public/clients/bsnl.png";
import crompton from "../../../public/clients/crompton-greaves.png";
import idea from "../../../public/clients/idea.png";
import larsen from "../../../public/clients/larsen-toubro.png";
import mpez from "../../../public/clients/mpez.png";
import ntpc from "../../../public/clients/ntpc.png";
import punj from "../../../public/clients/punj-lloyd.png";
import reliance from "../../../public/clients/reliance-industries.png";
import reliancePower from "../../../public/clients/reliance-power.png";
import vodafone from "../../../public/clients/vodafone.png";

/** Buyer names come from clientGroups in heritage.ts. */
const logos = [
  { name: "NTPC", src: ntpc },
  { name: "Reliance Industries", src: reliance },
  { name: "Airtel", src: airtel },
  { name: "L&T Power", src: larsen },
  { name: "Crompton Greaves", src: crompton },
  { name: "BSNL", src: bsnl },
  { name: "MP Poorv Kshetra Vidyut", src: mpez },
  { name: "Reliance Power", src: reliancePower },
  { name: "Vodafone", src: vodafone },
  { name: "Punj Lloyd", src: punj },
  { name: "Idea", src: idea },
];

/** One wall, no groups. The two buyers we have no logo for take the last space. */
export function LogoWall() {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:mt-12 lg:gap-5">
      {logos.map((logo) => (
        <li key={logo.name}>
          <span className="grid h-28 place-items-center rounded-[14px] border border-line bg-white p-4 lg:h-40 lg:p-6">
            <Image src={logo.src} alt="" sizes="200px" className="max-h-16 w-auto max-w-[82%] object-contain lg:max-h-[5.25rem]" />
          </span>
          <span className="mt-2 block text-center text-[1rem] leading-tight text-ink/80">{logo.name}</span>
        </li>
      ))}
      <li>
        <span className="grid h-28 place-items-center rounded-[14px] bg-mist p-3 text-center text-[1rem] font-semibold leading-snug lg:h-40 lg:text-[1.125rem]">
          Offshore Infrastructure and Nilshikkha Infrastructure
        </span>
      </li>
    </ul>
  );
}
