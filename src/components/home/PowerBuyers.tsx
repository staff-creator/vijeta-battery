import Image from "next/image";
import { SectionHead } from "./SectionHead";
import styles from "./PowerBuyers.module.css";

export const buyers = [
  { name: "NTPC", file: "ntpc", width: 480, height: 251 },
  { name: "POWERGRID", file: "powergrid", width: 480, height: 143 },
  { name: "MP Poorv Kshetra Vidyut Vitaran", file: "mpez", width: 337, height: 337 },
  { name: "Tata Power", file: "tata-power", width: 480, height: 290 },
  { name: "Torrent Power", file: "torrent-power", width: 480, height: 148 },
  { name: "Adani", file: "adani", width: 480, height: 164 },
  { name: "Reliance Power", file: "reliance-power", width: 480, height: 147 },
  { name: "Airtel", file: "airtel", width: 480, height: 484 },
  { name: "BSNL", file: "bsnl", width: 480, height: 171 },
];
const rows = [buyers.slice(0, 5), [...buyers.slice(5), buyers[0]]];

/** Logos running sideways. Each strip is repeated so it never shows a gap on wide screens. */
export function LogoStrip({ row, reverse = false }: { row: typeof buyers; reverse?: boolean }) {
  return (
    <div className={styles.strip} data-reverse={reverse}>
      {[0, 1, 2, 3].map((copy) => (
        <ul key={copy} data-own-motion="" aria-hidden={copy > 0 || undefined} className={styles.set}>
          {row.map((buyer) => (
            <li key={buyer.name} aria-hidden={(reverse && buyer.name === "NTPC") || undefined} className={styles.card}>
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
