import Image from "next/image";
import { SectionHead } from "./SectionHead";
import styles from "./PowerBuyers.module.css";

const buyers = [
  { name: "NTPC", file: "ntpc", width: 480, height: 251 },
  { name: "MP Poorv Kshetra Vidyut Vitaran", file: "mpez", width: 337, height: 337 },
  { name: "Reliance Power", file: "reliance-power", width: 480, height: 147 },
  { name: "L&T Power", file: "larsen-toubro", width: 480, height: 480 },
  { name: "Airtel", file: "airtel", width: 480, height: 484 },
  { name: "BSNL", file: "bsnl", width: 480, height: 171 },
  { name: "Vodafone", file: "vodafone", width: 480, height: 119 },
  { name: "Idea", file: "idea", width: 480, height: 287 },
];
const rows = [buyers.slice(0, 4), buyers.slice(4)];

/** Logos running sideways. Each strip is repeated so it never shows a gap on wide screens. */
function LogoStrip({ row, reverse = false }: { row: typeof buyers; reverse?: boolean }) {
  return (
    <div className={styles.strip} data-reverse={reverse}>
      {[0, 1, 2, 3, 4, 5].map((copy) => (
        <ul key={copy} data-own-motion="" aria-hidden={copy > 0 || undefined} className={styles.set}>
          {row.map((buyer) => (
            <li key={buyer.name} className={styles.card}>
              <Image src={`/clients/${buyer.file}.png`} alt={buyer.name} width={buyer.width} height={buyer.height} loading="eager" sizes="220px" className={styles.logo} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function PowerBuyers() {
  return (
    <>
      <SectionHead title="Power companies buy from us too">Our cells back up substations, plants and phone towers for names you know.</SectionHead>
      <div className="mt-8 grid gap-3 overflow-hidden lg:mt-12 lg:gap-5">
        <LogoStrip row={rows[0]} />
        <LogoStrip row={rows[1]} reverse />
      </div>
    </>
  );
}
