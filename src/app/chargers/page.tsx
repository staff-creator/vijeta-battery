import Image from "next/image";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, PageHero, SpecTable, body, gold, h2, h3 } from "@/components/page/kit";
import { chargerProducts } from "@/lib/our-work-media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Battery chargers",
  description:
    "Vijeta 30 V, 10 A float cum boost battery chargers for 15-cell lead acid banks, built on our own factory floor in Indore.",
  path: "/chargers",
});

const specs = [
  ["Battery bank", "Lead acid, 15 cells (about 30 V)"],
  ["Boost charging", "10 A"],
  ["DC load while charging", "Up to 6 A, continuous"],
  ["Modes", "Float cum boost, switches by itself"],
  ["Mains input", "230 V AC, 50 Hz (works from 170 to 270 V)"],
  ["Cabinet sizes", "410 x 450 x 310 mm or 400 x 555 x 310 mm"],
  ["Weight", "22 kg"],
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
        intro="30 V, 10 A float cum boost chargers for 15-cell lead acid banks, built on the same floor as our batteries."
        image="/our-work/charger-bench.jpg"
        alt="A Vijeta worker preparing charger wiring by hand at the bench"
        focus="40% 30%"
      >
        <a href={askHref} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask for a charger
        </a>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className={`${h2} max-w-[11ch]`}>30&nbsp;V, 10&nbsp;A charger</h2>
            <p className={`mt-5 max-w-[30rem] ${body}`}>
              It moves between boost and float on its own, and can run a DC load while the bank charges.
            </p>
            <p className="mt-5 max-w-[30rem] rounded-[12px] bg-mist p-5 text-[1.0625rem] leading-relaxed">
              Only for 15-cell lead acid banks. Don&rsquo;t use it on 12 V, 24 V or lithium batteries. Need another voltage? Ask us.
            </p>
          </div>
          <SpecTable headers={["", "30 V, 10 A"]} rows={specs} caption="30 V, 10 A charger specifications" />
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

      <Band title="Buying in bulk?" copy="Tell us the bank you need to charge and how many units. We'll come back with a price." label="Talk to our team" href="/contact" />
    </main>
  );
}
