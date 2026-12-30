import Image from "next/image";
import { Technology } from "@/components/site/Technology";
import { Band, Facts, PageHero, body, gold, h2 } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Inside the cell",
  description:
    "How VIJETA builds a lead-acid battery: grid casting, plate design, lead-calcium alloy, sealed case and unit-by-unit load testing at Vijeta Accumulators and New Technologies.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Technology"
        path="/technology"
        title="What's inside the case"
        intro="Four things decide whether a battery starts on the morning you need it. Here's how we build for each one."
        clip="/home/plates.mp4"
        image="/home/plates.jpg"
        alt="A worker joining battery plates by hand beside finished stacks"
        focus="60% 40%"
      >
        <a href="#technology" className={gold}>
          Look inside
        </a>
      </PageHero>
      <Technology />
      <section className="bg-mist lg:grid lg:grid-cols-2">
        <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[38rem]">
          <Image src="/our-work/machinery-conveyor.jpg" alt="Control panel and conveyor on a Vijeta production machine" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-16">
          <h2 className={h2}>The basics</h2>
          <p className={`mb-4 mt-4 max-w-[32rem] ${body}`}>For our automotive batteries.</p>
          <Facts
            items={[
              { label: "Voltage", value: "12 V, from 6 cells" },
              { label: "Grid alloy", value: "Lead-calcium" },
              { label: "Case", value: "Impact-resistant PP" },
              { label: "Load-tested", value: "Every single one" },
            ]}
          />
        </div>
      </section>
      <Band title="Which one suits you?" copy="Answer two quick questions and we'll confirm the fit." label="Find my battery" href="/#finder" />
    </main>
  );
}
