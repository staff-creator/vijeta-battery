import Image from "next/image";
import { Clip } from "@/components/page/Clip";
import { Band, Cutout, PageHero, body, gold, h2, h3 } from "@/components/page/kit";
import { BankBuilder } from "@/components/technology/BankBuilder";
import { BatterySteps } from "@/components/technology/BatterySteps";
import { qualityChecks } from "@/lib/heritage";
import { industrialProducts } from "@/lib/industrialProducts";
import { pageMetadata } from "@/lib/seo";
import { technology } from "@/lib/site";

export const metadata = pageMetadata({
  title: "How we make a battery",
  description:
    "Follow the eight steps from lead to battery, work out a battery bank and see what we check before a Vijeta battery leaves our Indore factory.",
  path: "/technology",
});

const factory = [
  { src: "/our-work/assembly-v3.mp4", poster: "/our-work/assembly-v3.jpg", title: "Cells put together by hand" },
  { src: "/our-work/machinery-v3.mp4", poster: "/our-work/machinery-v3.jpg", title: "One of our production machines" },
  { src: "/our-work/production-v3.mp4", poster: "/our-work/production-v3.jpg", title: "Plates going into their cases" },
  { src: "/our-work/finished-v3.mp4", poster: "/our-work/finished-v3.jpg", title: "Finished cells, stacked" },
];

const vehicle = [
  { image: "tractor", value: "Strong start", note: "For cold mornings", copy: technology[0].copy },
  { image: "car-suv", value: "Lead-calcium", note: "The metal inside", copy: technology[1].copy },
  { image: "commercial", value: "Tough case", note: "Thick plastic, for rough roads", copy: technology[2].copy },
];

const rows = industrialProducts.find((item) => item.slug === "tbs-san-cell")?.table?.rows ?? [];
const sizes = rows.map((row) => ({
  ah: Number(row[1]),
  charge: row[2],
  weight: Number(row[6]),
  acid: Number(row[7]),
  length: row[8],
  width: row[9],
  height: row[10],
}));

export default function TechnologyPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Technology"
        path="/technology"
        title="How we make a battery"
        intro="Eight steps in our own factory in Indore, and what we check before a battery leaves."
        clip="/home/plates-v3.mp4"
        image="/home/plates-v3.jpg"
        alt="A worker joining battery plates by hand beside finished stacks"
        focus="60% 40%"
      >
        <a href="#steps" className={gold}>
          See the steps
        </a>
      </PageHero>

      <BatterySteps />

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>Inside our factory</h2>
          <div className="relative mt-7 aspect-[4/3] overflow-hidden rounded-[16px] bg-ink/10 sm:aspect-[16/9] lg:mt-12">
            <Image src="/factory-wide.jpg" alt="Three people putting 2 V cells together by hand, with stacks of plates and finished cells around them" fill sizes="(max-width: 1023px) 130vw, 1360px" className="object-cover" />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-6 lg:mt-5 lg:grid-cols-4 lg:gap-5">
            {factory.map((item) => (
              <figure key={item.src}>
                <div className="relative overflow-hidden rounded-[16px]">
                  <Clip src={item.src} poster={item.poster} label={item.title} sizes="(max-width: 1023px) 90vw, 45vw" className="relative aspect-[4/5]" />
                </div>
                <figcaption className={`mt-3 ${h3}`}>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <BankBuilder sizes={sizes} />

      <section className="bg-paper lg:grid lg:grid-cols-2">
        <Clip src="/home/checking-v3.mp4" poster="/home/checking-v3.jpg" label="Plates being fitted into cells" focus="50% 40%" sizes="(max-width: 1023px) 130vw, 60vw" className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[42rem]" />
        <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-16">
          <h2 className={h2}>Checked four times</h2>
          <ol className="mt-6 lg:mt-8">
            {qualityChecks.map((item, index) => (
              <li key={item.title} className="flex gap-5 border-t border-line py-4 first:border-0 lg:py-5">
                <span aria-hidden="true" className="grid h-11 w-11 flex-none place-items-center rounded-full bg-sun font-display text-[1.5rem] font-bold text-night">
                  {index + 1}
                </span>
                <div>
                  <h3 className={h3}>{item.title}</h3>
                  <p className={`mt-1 ${body}`}>{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>In our vehicle batteries</h2>
          <dl className="mt-8 grid gap-9 lg:mt-12 lg:grid-cols-3 lg:gap-12">
            {vehicle.map((item) => (
              <div key={item.value} className="max-sm:grid max-sm:grid-cols-[7.5rem_1fr] max-sm:gap-x-4">
                <dd aria-hidden="true" className="max-sm:row-span-3">
                  <Cutout src={`/home/range/${item.image}.webp`} alt="" sizes="(max-width: 1023px) 90vw, 30vw" className="h-24 sm:mb-6 sm:h-44 lg:h-56" />
                </dd>
                <dt className="font-display text-[clamp(1.75rem,3.6vw,3.5rem)] font-bold leading-none">{item.value}</dt>
                <dd className="mt-1.5 text-[1.1875rem] font-semibold leading-snug sm:mt-3">{item.note}</dd>
                <dd className={`mt-2 max-w-[30rem] ${body}`}>{item.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Band image="/our-work/machinery-conveyor.jpg" title="Which one suits you?" copy="Tell us what it's for and we'll confirm the fit." label="Find my battery" href="/#finder" />
    </main>
  );
}
