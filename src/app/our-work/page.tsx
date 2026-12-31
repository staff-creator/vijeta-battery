import Image from "next/image";
import Link from "next/link";
import { LogoStrip, buyers } from "@/components/home/PowerBuyers";
import { Band, PageHero, Points, Steps, body, gold, h2, h3 } from "@/components/page/kit";
import { StateMap } from "@/components/work/StateMap";
import { SupplyTabs } from "@/components/work/SupplyTabs";
import { documentKit, tenderSteps } from "@/lib/heritage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Who we supply",
  description:
    "NTPC, POWERGRID, Tata Power, Airtel and state electricity boards in six states buy batteries from Vijeta in Indore. See who we supply, what we make and how a big order works.",
  path: "/our-work",
});

const range = [
  { title: "Cars, tractors and trucks", copy: "Gold and Silver batteries for anything with an engine.", href: "/products#vehicles", src: "/home/range/commercial.webp" },
  { title: "Homes", copy: "Tubular batteries and inverters for power cuts.", href: "/products#home", src: "/home/range/tall-150.webp" },
  { title: "Industry", copy: "2 V cells in clear cases, built into big banks.", href: "/products/tbs-san-cell", src: "/home/range/san-100.webp" },
  { title: "Chargers", copy: "Wired by hand for 15-cell banks.", href: "/chargers", src: "/home/range/charger.webp" },
];

export default function OurWorkPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Our work"
        path="/our-work"
        title="We back up the power companies"
        intro="When the grid trips, substations and phone towers run on batteries. We build those batteries on our own floor in Indore."
        clip="/our-work/process-v2.mp4"
        image="/our-work/process-poster-v2.jpg"
        alt="Finished Vijeta cells stacked on the factory floor"
      >
        <Link href="#tenders" className={gold}>
          How big orders work
        </Link>
      </PageHero>

      <section aria-label="Some of our buyers" className="overflow-hidden bg-band py-6 lg:py-9">
        <LogoStrip row={buyers} />
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>Who we supply</h2>
          <SupplyTabs />
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>State boards in six states</h2>
          <p className={`mt-4 max-w-[34rem] ${body}`}>Tap a state to see who buys from us there.</p>
          <StateMap />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>What we make</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-12 lg:grid-cols-4">
            {range.map((item) => (
              <li key={item.title}>
                <Link href={item.href} className="flex h-full flex-col rounded-[16px] bg-paper p-4 transition-colors hover:bg-lift sm:p-7">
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

      <section id="tenders" className="section-y scroll-mt-[var(--nav-h)] bg-paper">
        <div className="container-x">
          <h2 className={h2}>How a big order works</h2>
          <Steps items={tenderSteps} />
          <h3 className={`mt-14 ${h3}`}>Papers we can send</h3>
          <Points items={documentKit.map((item) => item.label)} />
        </div>
      </section>

      <Band title="Have a tender or bulk order?" copy="Share the number, the line items and the delivery location. We'll tell you what we can meet." label="Send a tender" href="/contact" />
    </main>
  );
}
