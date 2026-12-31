import Image from "next/image";
import Link from "next/link";
import { Band, PageHero, body, gold, h2, h3 } from "@/components/page/kit";
import { LogoWall } from "@/components/work/LogoWall";
import { OrderFilm } from "@/components/work/OrderFilm";
import { OrderSteps } from "@/components/work/OrderSteps";
import styles from "@/components/work/OrderSteps.module.css";
import { StateMap } from "@/components/work/StateMap";
import { documentKit } from "@/lib/heritage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Companies we've supplied",
  description:
    "NTPC, Reliance Power, Airtel and state electricity boards in five states buy batteries from Vijeta in Indore. See who buys from us, what we make and how an order works.",
  path: "/our-work",
});

const range = [
  { title: "Cars, tractors and trucks", copy: "Gold and Silver batteries for anything with an engine.", href: "/products#vehicles", src: "/home/range/commercial.webp" },
  { title: "Homes", copy: "Tubular batteries and inverters for power cuts.", href: "/products#home", src: "/home/range/tall-150.webp" },
  { title: "Industry", copy: "2 V cells in clear cases, built into big banks.", href: "/products/tbs-san-cell", src: "/home/range/san-100.webp" },
  { title: "Chargers", copy: "Wired by hand for 15-cell banks.", href: "/chargers", src: "/home/range/charger-full.webp" },
];

export default function OurWorkPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Our work"
        path="/our-work"
        title="We back up the power companies"
        intro="When the grid trips, substations and phone towers run on batteries. We build those batteries in our own factory in Indore."
        clip="/our-work/process-v2.mp4"
        image="/our-work/process-poster-v2.jpg"
        alt="Finished Vijeta cells stacked in the factory"
      >
        <Link href="#tenders" className={gold}>
          How an order works
        </Link>
      </PageHero>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>Companies we&rsquo;ve supplied</h2>
          <LogoWall />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>State boards in five states</h2>
          <p className={`mt-4 max-w-[36rem] ${body}`}>Made in Indore, running in substations from Gujarat to Bihar.</p>
        </div>
        <StateMap />
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>What we make</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-12 lg:grid-cols-4">
            {range.map((item) => (
              <li key={item.title}>
                <Link href={item.href} className="flex h-full flex-col rounded-[16px] bg-mist p-4 transition-colors hover:bg-lift sm:p-7">
                  <span className="relative block h-32 sm:h-52">
                    <Image src={item.src} alt="" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-contain" />
                  </span>
                  <span className={`mt-5 block ${h3}`}>{item.title}</span>
                  <span className="mt-2 block text-[1rem] leading-snug text-ink/75">{item.copy}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="tenders" className="section-y scroll-mt-[var(--nav-h)] bg-mist">
        <div className="container-x">
          <h2 className={h2}>How an order works</h2>
          <OrderFilm />
          <OrderSteps />
          <h3 className={`mt-14 ${h3}`}>Papers we can send</h3>
          <ul className={styles.papers}>
            {documentKit.map((item) => (
              <li key={item.label}>{item.label}</li>
            ))}
          </ul>
        </div>
      </section>

      <Band image="/dispatch-packaging.jpg" title="Have a tender or bulk order?" copy="Send us the tender or a list of what you need, and where it should go." label="Send a tender" href="/contact" />
    </main>
  );
}
