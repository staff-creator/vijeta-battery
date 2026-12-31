import Link from "next/link";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, Cutout, PageHero, body, gold, h2, h3, textLink } from "@/components/page/kit";
import { homeFamilies } from "@/lib/homeProducts";
import { pageMetadata } from "@/lib/seo";
import { categories, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Batteries, inverters and chargers",
  description:
    "Batteries for cars, tractors, rickshaws and trucks, tubular inverter batteries, home inverters, SAN cells for industry and chargers. See the specs and ask for a price.",
  path: "/products",
});

const card = "flex h-full flex-col rounded-[16px] p-4 transition-colors hover:bg-lift sm:p-6";

const places = [
  { label: "Vehicles", href: "#vehicles", src: "/home/range/commercial.webp" },
  { label: "Home", href: "#home", src: "/home/range/tall-150.webp" },
  { label: "Industry", href: "#industry", src: "/home/range/san-100-angle.webp" },
];

const vehicles = [
  { name: "Cars and SUVs", from: "Car & SUV", src: "/home/range/car-suv.webp" },
  { name: "Tractors", from: "Tractor", src: "/home/range/tractor.webp" },
  { name: "Auto rickshaws", from: "Auto rickshaw", src: "/home/range/rickshaw.webp" },
  { name: "Trucks and buses", from: "Commercial & HCV", src: "/home/range/commercial.webp" },
].map((item) => ({ ...item, copy: categories.find((category) => category.title === item.from)?.copy ?? "" }));

const series = [
  { name: "Gold", metal: "metal-gold", months: 36, copy: "For heavier use." },
  { name: "Silver", metal: "metal-silver", months: 24, copy: "For everyday driving, at a lower price." },
];

const homeModels = homeFamilies.flatMap((family) =>
  family.models.map((model) => ({
    ...model,
    href: `/products/${family.slug}#${model.id}`,
    src: model.id === "225ah" ? "/products/battery-150-tall-angle-cut.webp" : model.photo.src,
  })),
);

const industry = [
  { name: "SAN 100", copy: "2 V clear cells, 100 Ah and up", href: "/products/tbs-san-cell", src: "/home/range/san-100-angle.webp" },
  { name: "SAN 200", copy: "2 V clear cell, 200 Ah", href: "/products/san-200", src: "/home/range/san-200.webp" },
  { name: "Charger", copy: "30 V, 10 A, for 15-cell lead acid banks", href: "/chargers", src: "/home/range/charger-full.webp" },
];

export default function ProductsPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Products"
        path="/products"
        title="Batteries, inverters and chargers"
        intro="Pick by where you'll use it: in a vehicle, at home or on an industrial site."
        aside={
          <ul data-own-motion="" className="grid grid-cols-3 gap-3 lg:gap-5">
            {places.map((place) => (
              <li key={place.label}>
                <a href={place.href} className="flex h-full flex-col rounded-[16px] bg-soft p-3 text-center transition-colors hover:bg-lift lg:p-5">
                  <Cutout src={place.src} alt="" priority sizes="(max-width: 1024px) 30vw, 15vw" className="h-28 sm:h-40 lg:h-64" />
                  <span className={`mt-3 ${h3}`}>{place.label}</span>
                </a>
              </li>
            ))}
          </ul>
        }
      >
        <Link href="/#finder" className={gold}>
          Find my battery
        </Link>
      </PageHero>

      <section id="vehicles" className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>For vehicles</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-10 lg:grid-cols-4">
            {vehicles.map((item) => (
              <li key={item.name}>
                <a href={whatsappLink(`Hi Vijeta Batteries, I need a battery for: ${item.name}. My vehicle is `)} target="_blank" rel="noopener noreferrer" className={`${card} bg-mist`}>
                  <Cutout src={item.src} alt="" sizes="(max-width: 1024px) 45vw, 22vw" className="h-28 sm:h-48" />
                  <span className={`mt-5 block ${h3}`}>{item.name}</span>
                  <span className="mb-3 mt-2 block text-[1rem] leading-snug text-ink/75">{item.copy}</span>
                  <span className="mt-auto font-semibold text-royal underline underline-offset-4">Ask for a price</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-[12px] bg-mist p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div>
              <h3 className={h3}>Driving an e-rickshaw?</h3>
              <p className={`mt-2 max-w-[42rem] ${body}`}>
                We also supply 12 V, 100 Ah e-rickshaw batteries, 410 x 175 x 270 mm. Four in series make a 48 V set.
              </p>
            </div>
            <a
              href={whatsappLink("Hi Vijeta Batteries, I need 12 V 100 Ah e-rickshaw batteries. Which brands do you have, and what is the price for ")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${textLink} mt-2 shrink-0 text-royal`}
            >
              Ask for brand and price
            </a>
          </div>
        </div>
      </section>

      <section id="series" className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>Gold or Silver</h2>
          <p className={`mt-4 max-w-[34rem] ${body}`}>Vehicle batteries come in two series. Both are tested the same way.</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-5">
            {series.map((item) => (
              <li key={item.name} className={`${item.metal} flex items-center justify-between gap-4 rounded-[16px] p-5 text-[#081a44] sm:p-7`}>
                <span>
                  <span className="block font-display text-[2rem] font-bold leading-none lg:text-[2.5rem]">{item.name}</span>
                  <span className="mt-2 block text-[1.0625rem] font-medium leading-snug">{item.copy}</span>
                </span>
                <span className="shrink-0 text-right font-display font-bold leading-none">
                  <span className="block text-[3.5rem] leading-[0.85] lg:text-[5rem]">{item.months}</span>
                  <span className="mt-1.5 block text-[1.0625rem]">months warranty</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="home" className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>For homes</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-10 lg:grid-cols-6">
            {homeModels.map((model, at) => (
              <li key={model.id} className={`${at === 0 ? "col-span-2" : ""} ${at < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
                <Link href={model.href} className={`${card} bg-mist`}>
                  <Cutout src={model.src} alt="" sizes="(max-width: 1024px) 60vw, 35vw" className={`${at === 0 ? "h-52" : "h-32"} sm:h-60`} />
                  <span className={`mt-5 block ${h3}`}>{model.name}</span>
                  <span className="mt-1.5 block text-[1.0625rem] leading-snug text-ink/75">{model.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-x-8">
            {homeFamilies.map((family) => (
              <Link key={family.slug} href={`/products/${family.slug}`} className={`${textLink} text-royal`}>
                Compare {family.name.toLowerCase()}
              </Link>
            ))}
          </p>
        </div>
      </section>

      <section id="industry" className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>For industry</h2>
          <p className={`mt-4 max-w-[36rem] ${body}`}>
            Cells for substations, factories, solar and phone towers. The case is clear, so you can check the plates and acid level without opening it.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-10 lg:grid-cols-4">
            {industry.map((item) => (
              <li key={item.name} className="last:col-span-2">
                <Link href={item.href} className={`${card} bg-paper`}>
                  <Cutout src={item.src} alt="" sizes="(max-width: 1024px) 60vw, 35vw" className="h-52 sm:h-72 lg:h-80" />
                  <span className={`mt-5 block ${h3}`}>{item.name}</span>
                  <span className="mt-1.5 block text-[1.0625rem] leading-snug text-ink/75">{item.copy}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={`mt-6 ${body}`}>
            We also make{" "}
            <Link href="/products/hdp-tubular" className="font-semibold text-royal underline underline-offset-4">HDP tubular batteries</Link>{" "}
            and{" "}
            <Link href="/products/opzs-tbs" className="font-semibold text-royal underline underline-offset-4">OPzS cells</Link>.
          </p>
        </div>
      </section>

      <Band image="/quality-checking-wide.jpg" title="Can't decide?" copy="Tell us your vehicle, or what you need to run at home or on site. We'll tell you which battery fits." label="Ask on WhatsApp" href={site.whatsapp} />
    </main>
  );
}
