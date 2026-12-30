import Link from "next/link";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, Facts, PageHero, Points, SpecTable, body, gold, h2, h3 } from "@/components/page/kit";
import { getGroupHref, getRelatedSeries, getSeriesHref, type HomePowerGroup, type HomePowerSeries } from "@/lib/homePower";

export function HomePowerSeriesDetail({ series, group }: { series: HomePowerSeries; group: HomePowerGroup }) {
  const related = getRelatedSeries(series);

  return (
    <main id="main">
      <PageHero
        crumb={series.name}
        path={getSeriesHref(series)}
        parent={{ label: group.name, href: getGroupHref(group) }}
        title={series.name}
        intro={series.intro}
        aside={
          <Facts
            items={[
              { label: "Range", value: series.range },
              { label: "Type", value: series.waveform },
              { label: "Warranty", value: series.warranty },
            ]}
          />
        }
      >
        <a href={whatsappLink(`Hi VIJETA, please send me a price for the ${series.name}. I need `)} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask for a price
        </a>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={`${h2} max-w-[14ch]`}>{series.tagline.replace(/\.$/, "")}</h2>
            {series.description.map((paragraph) => (
              <p key={paragraph} className={`mt-5 max-w-[38rem] ${body}`}>
                {paragraph}
              </p>
            ))}
            <p className="mt-6 max-w-[38rem] rounded-[12px] bg-mist p-5 text-[1.0625rem] leading-relaxed">
              Confirm the exact capacity and warranty with us before you buy.
            </p>
          </div>
          <Points items={series.features} columns="" />
        </div>
      </section>

      {series.table && (
        <section className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>Models and specs</h2>
            <p className="mt-4 text-[1.0625rem] text-ink/75">Swipe the table sideways to see every column.</p>
            <SpecTable headers={series.table.headers} rows={series.table.rows} caption={`${series.name} models`} />
          </div>
        </section>
      )}

      <section className={`section-y ${series.table ? "bg-white" : "bg-mist"}`}>
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={h2}>Good for</h2>
            <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2 font-display text-[1.625rem] font-bold leading-tight text-royal sm:text-[2.25rem]">
              {series.applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {related.length > 0 && (
            <div>
              <h2 className={h2}>Compare with</h2>
              <ul className="mt-4">
                {related.map((item) => (
                  <li key={item.slug} className="border-t border-ink/20 first:border-0">
                    <Link href={getSeriesHref(item)} className="block py-4 hover:text-royal">
                      <span className={`block ${h3}`}>{item.name}</span>
                      <span className={`mt-1 block ${body}`}>{item.range}, {item.waveform.toLowerCase()}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <Band title="Send us your load list" copy="Tell us what must stay on and for how long. We'll size the setup for you." label="Get it sized" href="/contact" />
    </main>
  );
}
