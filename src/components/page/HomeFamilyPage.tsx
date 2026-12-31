import Image from "next/image";

import { whatsappLink } from "@/components/home/whatsapp";
import { Band, Cutout, PageHero, Points, SpecTable, body, gold, h2, h3, heroShot, textLink } from "@/components/page/kit";
import type { HomeFamily } from "@/lib/homeProducts";

export function HomeFamilyPage({ family }: { family: HomeFamily }) {
  const { hero, closeUps } = family;
  return (
    <main id="main">
      <PageHero
        crumb={family.name}
        path={`/products/${family.slug}`}
        parent={{ label: "All products", href: "/products" }}
        title={family.name}
        intro={family.intro}
        image={hero.cutout ? undefined : hero.src}
        alt={hero.alt}
        aside={<Cutout src={hero.src} alt={hero.alt} priority sizes="(max-width: 1024px) 90vw, 45vw" className={heroShot} />}
      >
        <a href={whatsappLink(`Hi Vijeta Batteries, please send me a price. I'm looking at your ${family.name.toLowerCase()}. I need to run `)} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask for a price
        </a>
      </PageHero>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>{family.chooseTitle}</h2>
          <ul className={`mt-6 grid gap-x-12 lg:mt-10 ${family.models.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {family.models.map((model) => (
              <li key={model.id} id={model.id} className="scroll-mt-28 py-4 max-sm:grid max-sm:grid-cols-[8.5rem_1fr] max-sm:content-start max-sm:gap-x-4 sm:py-5">
                <span className="block rounded-[12px] bg-mist p-3 max-sm:row-span-3 max-sm:self-start sm:mb-5 sm:p-6">
                  <Cutout src={model.photo.src} alt={model.photo.alt} sizes="(max-width: 1024px) 90vw, 40vw" className="h-32 sm:h-56 lg:h-64" />
                </span>
                <h3 className={h3}>{model.name}</h3>
                <p className={`mt-2 max-w-[34rem] ${body}`}>{model.pick}</p>
                <a
                  href={whatsappLink(`Hi Vijeta Batteries, please send me a price for the ${model.name} (${family.name.toLowerCase()}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textLink} text-royal`}
                >
                  Ask about this one
                </a>
              </li>
            ))}
          </ul>
          <SpecTable headers={["", ...family.models.map((model) => model.name)]} rows={family.specs} caption={`${family.name} compared`} />
        </div>
      </section>

      {closeUps.length > 0 && (
        <section className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>Up close</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-6">
              {closeUps.map((view) => (
                <figure key={view.src} className={closeUps.length % 2 ? "group max-sm:first:col-span-2" : ""}>
                  <span className="relative block aspect-[4/5] overflow-hidden max-sm:group-first:aspect-[4/3] rounded-[12px] bg-paper">
                    <Image
                      src={view.src}
                      alt={view.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className={view.cutout ? "object-contain p-5" : "object-cover"}
                    />
                  </span>
                  <figcaption className="mt-3 text-[1.0625rem]">{view.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`section-y ${closeUps.length > 0 ? "bg-paper" : "bg-mist"}`}>
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          {family.shared.length > 0 && (
            <div>
              <h2 className={h2}>On all three</h2>
              <Points items={family.shared} columns="" />
            </div>
          )}
          <div className={family.shared.length ? "" : "lg:col-span-2"}>
            <h2 className={h2}>Using it safely</h2>
            <Points items={family.care} columns={family.shared.length ? "" : "lg:grid-cols-3"} />
          </div>
        </div>
      </section>

      <Band image="/our-work/machinery-video-poster-v2.jpg" title="Not sure what you need?" copy="Tell us what must stay on and for how long. We'll size it for you." label="Get it sized" href="/contact" />
    </main>
  );
}
