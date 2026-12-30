import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { homeFamilies } from "@/lib/homeProducts";
import car from "../../../public/home/range/car-suv.webp";
import rickshaw from "../../../public/home/range/auto-rickshaw.webp";
import tractor from "../../../public/home/range/tractor.webp";
import truck from "../../../public/home/range/commercial.webp";
import charger from "../../../public/home/range/charger.webp";
import inverter880 from "../../../public/home/range/inverter-880.webp";
import inverter950q from "../../../public/home/range/inverter-950q.webp";
import san100 from "../../../public/home/range/san-100.webp";
import short150 from "../../../public/home/range/short-150.webp";
import tall150 from "../../../public/home/range/tall-150.webp";
import tall225 from "../../../public/home/range/tall-225.webp";
import styles from "./ProductRange.module.css";

type Shot = { image: StaticImageData; alt: string; /** Share of the tile's width, set so everything looks the same size. */ width: string };
type Product = Shot & { name: string; line: string; href: string };

const shots: Record<string, Shot> = {
  "150ah": { image: tall150, alt: "Vijeta 150 Ah tall tubular battery", width: "72%" },
  "150ah-short": { image: short150, alt: "Vijeta 150 Ah short tubular battery", width: "80%" },
  "225ah": { image: tall225, alt: "Vijeta tall tubular battery, the case the 225 Ah comes in", width: "70%" },
  "880va": { image: inverter880, alt: "Vijeta 880 VA home inverter", width: "84%" },
  "950q": { image: inverter950q, alt: "Micromax 950Q solar home inverter", width: "80%" },
};

const products: Product[] = [
  ...homeFamilies.flatMap((family) =>
    family.models.map((model) => ({
      ...shots[model.id],
      name: `${model.name} ${family.slug === "inverter-batteries" ? "battery" : "inverter"}`,
      line: model.summary,
      href: `/products/${family.slug}#${model.id}`,
    })),
  ),
  { image: san100, alt: "Vijeta SAN 100 cell in its clear container", width: "25%", name: "SAN 100 cell", line: "2 V, for industry and solar", href: "/products/tbs-san-cell" },
  { image: charger, alt: "Front panel of the Vijeta 30 V, 10 A charger", width: "64%", name: "Battery charger", line: "30 V, 10 A", href: "/chargers" },
];

const vehicles: Shot[] = [
  { image: car, alt: "Car", width: "31%" },
  { image: tractor, alt: "Tractor", width: "23%" },
  { image: rickshaw, alt: "Auto rickshaw", width: "17%" },
  { image: truck, alt: "Truck", width: "23%" },
];

export function ProductRange() {
  return (
    <ul className={styles.grid}>
      {products.map((product, index) => (
        <li key={product.name} className={index === 0 ? styles.lead : undefined}>
          <Link href={product.href} className={styles.tile}>
            <span className={styles.name}>{product.name}</span>
            <span className={styles.line}>{product.line}</span>
            <span className={styles.stage}>
              <span className={styles.stand} style={{ width: product.width }}>
                <Image
                  src={product.image}
                  alt={product.alt}
                  sizes={index === 0 ? "(max-width: 1023px) 70vw, 460px" : "(max-width: 1023px) 40vw, 240px"}
                  className={styles.shot}
                />
              </span>
            </span>
          </Link>
        </li>
      ))}
      <li className={styles.wide}>
        <Link href="/products#vehicles" className={`${styles.tile} ${styles.road}`}>
          <span className={styles.name}>Vehicle batteries</span>
          <span className={styles.line}>Tell us what you drive and we&rsquo;ll match the battery</span>
          <span className={styles.vehicles}>
            {vehicles.map((vehicle) => (
              <Image key={vehicle.alt} src={vehicle.image} alt={vehicle.alt} sizes="(max-width: 1023px) 30vw, 190px" style={{ width: vehicle.width }} />
            ))}
          </span>
        </Link>
      </li>
    </ul>
  );
}
