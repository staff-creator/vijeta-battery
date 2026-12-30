import Link from "next/link";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, Facts, PageHero, Steps, body, gold, h2, h3, textLink } from "@/components/page/kit";
import { getGroupHref, getSeriesHref, homePowerGroups, type HomePowerGroup } from "@/lib/homePower";

const chooser: Record<string, { title: string; copy: string }[]> = {
  "home-inverters": [
    { title: "Add up the load", copy: "Total the watts of everything that must stay on, then leave some room for appliances that surge at start." },
    { title: "Pick the wave", copy: "Pure sine wave for computers and electronics. Square wave is fine for fans, lights and basic appliances." },
    { title: "Match the battery", copy: "The inverter's VA and the battery's Ah have to work together. Tell us your outage hours and we'll size the pair." },
  ],
  "inverter-batteries": [
    { title: "Count your outage hours", copy: "Longer cuts need more Ah, and a charger that can refill the battery before the next one." },
    { title: "Think about upkeep", copy: "Tubular batteries need a water check now and then. Lithium packs don't." },
    { title: "Check the warranty", copy: "Ask for the written warranty period for the exact capacity you're buying." },
  ],
  "lithtec-combo": [
    { title: "Match UPS to battery", copy: "Voltage, capacity and UPS model have to line up. The pairing chart on the combo page shows how." },
    { title: "Buy it as one system", copy: "The charger is tuned for lithium, so the pack refills faster." },
    { title: "Leave room to grow", copy: "Start with a 12.8 V flat setup or go up to 51.2 V for a whole house." },
  ],
};

export const homePowerPhotos: Record<string, { src: string; alt: string }> = {
  "home-inverters": { src: "/home-inverter.jpg", alt: "A Vijeta digital home inverter outside the factory" },
  "inverter-batteries": { src: "/inverter-battery.jpg", alt: "A Vijeta inverter battery outside the factory" },
};

export function HomePowerCategory({ group }: { group: HomePowerGroup }) {
  const photo = homePowerPhotos[group.slug];
  const siblings = homePowerGroups.filter((item) => item.slug !== group.slug);

  return (
    <main id="main">
      <PageHero
        crumb={group.name}
        path={getGroupHref(group)}
        parent={{ label: "All products", href: "/products" }}
        title={group.name}
        intro={group.intro}
        image={photo?.src}
        alt={photo?.alt}
        focus="50% 60%"
        aside={<Facts items={group.stats} />}
      >
        <a href={whatsappLink(`Hi VIJETA, I'm looking at ${group.name}. My power cuts last `)} target="_blank" rel="noopener noreferrer" className={gold}>
          Help me choose
        </a>
        <a href="#series" className={`${textLink} justify-center`}>
          See the models
        </a>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x">
          <h2 className={h2}>How to choose</h2>
          <Steps items={chooser[group.slug] ?? []} />
        </div>
      </section>

      <section id="series" className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>The models</h2>
          <ul className="mt-6 lg:mt-10">
            {group.series.map((series) => (
              <li key={series.slug} className="border-t border-ink/20 last:border-b">
                <Link href={getSeriesHref(series)} className="grid gap-x-10 gap-y-3 py-6 lg:grid-cols-[1.1fr_1fr_auto] lg:items-center">
                  <span>
                    <span className={`block ${h3}`}>{series.name}</span>
                    <span className={`mt-1 block ${body}`}>{series.tagline}</span>
                  </span>
                  <span className="text-[1.0625rem] font-semibold leading-snug">
                    <span className="block">{series.range}</span>
                    <span className="block">{series.waveform}</span>
                    <span className="block">{series.warranty} warranty</span>
                  </span>
                  <span className={`${textLink} text-royal`}>See details</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x grid gap-6 lg:grid-cols-2 lg:gap-20">
          <h2 className={`${h2} max-w-[12ch]`}>Also for your home</h2>
          <div>
            {siblings.map((item) => (
              <Link key={item.slug} href={getGroupHref(item)} className="block border-t border-ink/20 py-5 first-of-type:border-0 hover:text-royal">
                <span className={`block ${h3}`}>{item.name}</span>
                <span className={`mt-1 block ${body}`}>{item.intro}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Band title="Send us your load list" copy="Fans, lights, fridge, router: tell us what must stay on and for how long. We'll size it." label="Get it sized" href="/contact" />
    </main>
  );
}
