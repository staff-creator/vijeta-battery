import Image from "next/image";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, Cutout, PageHero, SpecTable, Steps, body, gold, h2, h3, heroShot, textLink } from "@/components/page/kit";
import { chargerProducts } from "@/lib/our-work-media";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Battery chargers",
  description:
    "Vijeta 30 V, 10 A manual battery charger for 15-cell lead acid banks, with 18 to 42 V output, three meters and a 24-month warranty.",
  path: "/chargers",
});

const specs = [
  ["Type", "VANT/1P/30/Man./10"],
  ["Battery bank", "Lead acid, 15 cells (about 30 V)"],
  ["Output", "18 to 42 V DC, 10 A maximum"],
  ["Voltage control", "Manual, with coarse and fine knobs"],
  ["Mains input", "230 V AC, 50 Hz (works from 170 to 270 V)"],
  ["Meters", "AC voltage, DC voltage and DC current"],
  ["Lights", "5, including earth fault + and -"],
  ["Protection", "MCB and fuse on both the AC and DC sides"],
  ["Cabinet sizes", "410 x 450 x 310 mm or 400 x 555 x 310 mm"],
  ["Weight", "22 kg"],
  ["Warranty", "24 months"],
];

const phases = [
  { title: "Single phase", copy: "Made in two types. The 30 V, 10 A one is shown below.", label: "Ask about single phase", ask: "Hi Vijeta Batteries, I need a single phase battery charger for " },
  { title: "3 phase", copy: "For sites with a 3 phase supply.", label: "Ask about 3 phase", ask: "Hi Vijeta Batteries, I need a 3 phase battery charger for " },
];

const howTo = [
  { title: "Connect the battery", copy: "Red to plus, black to minus." },
  { title: "Set the voltage", copy: "Use the coarse knob first, then the fine one." },
  { title: "Watch the meters", copy: "Keep an eye on them while it charges." },
  { title: "Turn it off", copy: "It won't stop by itself, so switch it off when the battery is full." },
];

const build = ["Cabinets", "Wiring", "Controls and meters", "Wiring it up"].map((title) => chargerProducts.find((item) => item.title === title)!);


const askHref = whatsappLink("Hi Vijeta Batteries, I need a battery charger for ");

export default function ChargersPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Chargers"
        path="/chargers"
        parent={{ label: "All products", href: "/products" }}
        title="Chargers, wired by hand"
        intro="Single phase and 3 phase chargers, built in the same factory as our batteries."
        aside={
          <Cutout
            src="/home/range/charger-full.webp"
            alt="Front panel of the Vijeta 30 V, 10 A charger with three meters, two voltage knobs, breakers and indicator lights"
            priority
            sizes="(max-width: 1024px) 90vw, 45vw"
            className={heroShot}
          />
        }
      >
        <a href={askHref} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask for a charger
        </a>
      </PageHero>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>Single phase and 3 phase</h2>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:mt-12">
            {phases.map((item) => (
              <li key={item.title} className="flex flex-col items-start rounded-[16px] bg-paper p-6 sm:p-8">
                <h3 className={h3}>{item.title}</h3>
                <p className={`mb-5 mt-2 ${body}`}>{item.copy}</p>
                <a href={whatsappLink(item.ask)} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-auto`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className={`${h2}`}>30&nbsp;V, 10&nbsp;A charger</h2>
            <p className={`mt-5 max-w-[30rem] ${body}`}>
              You set the voltage yourself, from 18 to 42 V, and read it on three meters on the front. It does not switch off by itself, so turn it off when the battery is full.
            </p>
            <p className="mt-5 max-w-[30rem] rounded-[12px] bg-mist p-5 text-[1.0625rem] leading-relaxed">
              Only for 15-cell lead acid banks. Don&rsquo;t use it on 12 V, 24 V or lithium batteries. Need another voltage? Ask us.
            </p>
            <figure className="mt-6 max-w-[30rem]">
              <span className="block rounded-[12px] bg-mist p-6">
                <Cutout src="/products/charger-back-cut.webp" alt="Back of the charger cabinet with its air vents" sizes="(max-width: 1024px) 90vw, 30rem" className="h-56" />
              </span>
              <figcaption className="mt-3 text-[1.0625rem]">Vented back panel</figcaption>
            </figure>
          </div>
          <SpecTable headers={["", "30 V, 10 A"]} rows={specs} caption="30 V, 10 A charger specifications" />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>Using it safely</h2>
          <p className="mt-6 max-w-[46rem] rounded-[12px] bg-fill p-5 text-[1.125rem] font-semibold leading-snug text-white">
            Risk of electric shock. Charge in an airy place, away from fire, sparks, water and children.
          </p>
          <Steps items={howTo} columns="lg:grid-cols-4" />
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>How one gets built</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:mt-12">
            {build.map((item) => (
              <figure key={item.code}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ink/10">
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                </div>
                <figcaption className="mt-3 sm:mt-4">
                  <span className={`block ${h3}`}>{item.title}</span>
                  <span className={`mt-1.5 block max-w-[34rem] ${body}`}>{item.detail}</span>
                </figcaption>
              </figure>
            ))}
            <figure className="col-span-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ink/10 sm:aspect-[2/1]">
                <Image
                  src="/our-work/charger-finished.jpg"
                  alt="A finished Vijeta charger with its three meters, two voltage knobs, breakers and alarm lights, and more cabinets behind it"
                  fill
                  sizes="(max-width: 640px) 170vw, 1360px"
                  className="object-cover object-[46%_50%]"
                />
              </div>
              <figcaption className="mt-3 sm:mt-4">
                <span className={`block ${h3}`}>Finished</span>
                <span className={`mt-1.5 block max-w-[34rem] ${body}`}>Meters, knobs, breakers and alarm lights, all on the front.</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <Band image="/our-work/charger-enclosures.jpg" title="Buying in bulk?" copy="Tell us the bank you need to charge and how many units. We'll come back with a price." label="Talk to our team" href="/contact" />
    </main>
  );
}
