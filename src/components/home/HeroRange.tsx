import Image from "next/image";
import battery from "../../../public/home/hero/battery.webp";
import charger from "../../../public/home/hero/charger.webp";
import san from "../../../public/home/hero/san.webp";

/** The real products standing together; each is set down in turn as the page opens. */
export function HeroRange() {
  return (
    <div className="hero-range">
      <Image src={charger} alt="Vijeta battery charger" priority sizes="(max-width: 1023px) 45vw, 26vw" className="hero-set hero-range__charger" />
      <Image src={san} alt="Vijeta SAN 100 cell" priority sizes="(max-width: 1023px) 15vw, 9vw" className="hero-set hero-range__san" />
      <Image src={battery} alt="Vijeta 150 Ah tall tubular battery" priority sizes="(max-width: 1023px) 60vw, 38vw" className="hero-set hero-range__battery" />
    </div>
  );
}
