import Image from "next/image";
import { Technology } from "@/components/site/Technology";
import { Band, Facts, PageHero, Steps, body, gold, h2 } from "@/components/page/kit";
import { plantSteps } from "@/lib/heritage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Inside a lead-acid battery",
  description:
    "What each part of a Vijeta battery does: the plates that start the engine, the lead-calcium grids, the sealed case and the load test before it leaves our Indore plant.",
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
          <p className={`mb-4 mt-4 max-w-[32rem] ${body}`}>For our vehicle batteries.</p>
          <Facts
            items={[
              { label: "Voltage", value: "12 V, from 6 cells" },
              { label: "Grid alloy", value: "Lead-calcium" },
              { label: "Case", value: "Impact-resistant PP" },
              { label: "Warranty", value: "36 months Gold, 24 Silver" },
            ]}
          />
        </div>
      </section>
      <section id="steps" className="section-y bg-paper">
        <div className="container-x">
          <h2 className={`${h2} max-w-[16ch]`}>Eight steps from lead to battery</h2>
          <Steps items={plantSteps} columns="lg:grid-cols-4" />
        </div>
      </section>
      <Band title="Which one suits you?" copy="Tell us what it's for and we'll confirm the fit." label="Find my battery" href="/#finder" />
    </main>
  );
}
