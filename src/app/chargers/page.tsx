import Image from "next/image";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, PageHero, body, gold, h2, h3 } from "@/components/page/kit";
import { chargerProducts } from "@/lib/our-work-media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Charging solutions — for business",
  description:
    "Vijeta battery chargers, built on our factory floor. Explore the control electronics, power stage, cabinets and bench assembly behind every unit — and talk to us about bulk supply.",
  path: "/chargers",
});

/** Application types drawn from the battery ranges Vijeta already builds for. */
const chargingTypes = [
  {
    label: "Workshop & counter",
    detail: "Day-to-day top-ups for batteries on the bench or at the dealer counter.",
  },
  {
    label: "Two-wheelers & rickshaws",
    detail: "Compact cabinets for the small battery sets that run the daily route.",
  },
  {
    label: "Cars & SUVs",
    detail: "Chargers matched to the automotive battery range we build in-house.",
  },
  {
    label: "Trucks & industry",
    detail: "Larger transformer-based units for commercial and industrial battery banks.",
  },
];

const askHref = whatsappLink("Hi VIJETA, I need a battery charger for ");

export default function ChargersPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Chargers"
        path="/chargers"
        parent={{ label: "All products", href: "/products" }}
        title="Chargers, wired by hand"
        intro="Built on the same floor as our batteries, for dealers, fleets and industrial sites."
        image="/our-work/charger-bench.jpg"
        alt="A Vijeta worker preparing charger wiring by hand at the bench"
        focus="40% 30%"
      >
        <a href={askHref} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask for a charger
        </a>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={`${h2} max-w-[11ch]`}>What do you need to charge?</h2>
          <dl>
            {chargingTypes.map((type) => (
              <div key={type.label} className="border-t border-ink/20 py-5 first:border-0 first:pt-0 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-8">
                <dt className={h3}>{type.label}</dt>
                <dd className={`mt-1.5 sm:mt-0 ${body}`}>{type.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={`${h2} max-w-[14ch]`}>How one gets built</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-12 ">
            {chargerProducts.filter((item) => item.image.src !== "/our-work/charger-bench.jpg").reverse().map((item) => (
              <figure key={item.code}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ink/10">
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-4">
                  <span className={`block ${h3}`}>{item.title}</span>
                  <span className={`mt-1.5 block max-w-[34rem] ${body}`}>{item.detail}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Band title="Buying in bulk?" copy="We'll match the charger to your battery range and talk through supply." label="Talk to our team" href="/contact" />
    </main>
  );
}
