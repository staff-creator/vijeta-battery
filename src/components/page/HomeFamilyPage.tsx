import Image from "next/image";

import { whatsappLink } from "@/components/home/whatsapp";
import { Band, Facts, PageHero, Points, SpecTable, body, gold, h2, h3, textLink } from "@/components/page/kit";
import type { HomeFamily } from "@/lib/homeProducts";

export function HomeFamilyPage({ family }: { family: HomeFamily }) {
  const [main, ...views] = family.photos;
  return (
    <main id="main">
      <PageHero
        crumb={family.name}
        path={`/products/${family.slug}`}
        parent={{ label: "All products", href: "/products" }}
        title={family.name}
        intro={family.intro}
        aside={
          main ? (
            <Image
              src={main.src}
              alt={main.alt}
              width={main.width}
              height={main.height}
              priority
              sizes="(max-width: 1024px) 80vw, 40vw"
              className="mx-auto h-auto max-h-[36svh] w-auto max-w-full mix-blend-multiply lg:max-h-[34rem]"
            />
          ) : (
            <Facts items={family.facts} />
          )
        }
      >
        <a href={whatsappLink(`Hi VIJETA, please send me a price. I'm looking at your ${family.name.toLowerCase()}. I need to run `)} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask for a price
        </a>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x">
          <h2 className={h2}>{family.chooseTitle}</h2>
          <ul className={`mt-6 grid gap-x-12 lg:mt-10 ${family.models.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {family.models.map((model) => (
              <li key={model.id} id={model.id} className="scroll-mt-28 border-t border-ink/20 py-6">
                <h3 className={h3}>{model.name}</h3>
                <p className={`mt-2 max-w-[34rem] ${body}`}>{model.pick}</p>
                <a
                  href={whatsappLink(`Hi VIJETA, please send me a price for the ${model.name} (${family.name.toLowerCase()}).`)}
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

      {views.length > 0 && (
        <section className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>The 150 Ah tall, up close</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {views.map((view) => (
                <figure key={view.src}>
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-[12px] bg-white">
                    <Image
                      src={view.src}
                      alt={view.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className={view.src.includes("top") ? "object-cover" : "object-contain p-5"}
                    />
                  </span>
                  <figcaption className="mt-3 text-[1.0625rem]">{view.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={`section-y ${views.length > 0 ? "bg-white" : "bg-mist"}`}>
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

      <Band title="Not sure what you need?" copy="Tell us what must stay on and for how long. We'll size it for you." label="Get it sized" href="/contact" />
    </main>
  );
}
