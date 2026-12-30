import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, Facts, PageHero, Points, SpecTable, body, gold, h2, h3 } from "@/components/page/kit";
import { HomePowerSeriesDetail } from "@/components/site/HomePowerSeriesDetail";
import { industrialProducts } from "@/lib/industrialProducts";
import { getGroupForSeries, getHomePowerSeries, homePowerSeries } from "@/lib/homePower";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [
    ...industrialProducts.map((product) => ({ slug: product.slug })),
    ...homePowerSeries.map((series) => ({ slug: series.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const series = getHomePowerSeries(slug);
  if (series) {
    const group = getGroupForSeries(slug);
    return {
      title: `${series.name} · ${group?.name ?? "Home Power"}`,
      description: series.intro,
      alternates: { canonical: `/products/${slug}` },
    };
  }

  const product = industrialProducts.find((item) => item.slug === slug);
  if (!product) return {};
  return { title: product.name, description: product.intro, alternates: { canonical: `/products/${slug}` } };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const series = getHomePowerSeries(slug);
  if (series) {
    const group = getGroupForSeries(slug);
    if (!group) notFound();
    return <HomePowerSeriesDetail series={series} group={group} />;
  }

  const product = industrialProducts.find((item) => item.slug === slug);
  if (!product) notFound();

  const ask = whatsappLink(`Hi VIJETA, please send me a price for ${product.name}. We need `);
  const facts = product.atAGlance ?? [
    { label: "Type", value: product.category },
    { label: "Used in", value: product.applications.slice(0, 3).join(", ") },
  ];

  return (
    <main id="main">
      <PageHero
        crumb={product.name}
        path={`/products/${product.slug}`}
        parent={{ label: "All products", href: "/products" }}
        title={product.name}
        intro={product.intro}
        image={product.detailImage ?? product.image}
        alt={`${product.name} cell, photographed at Vijeta`}
        focus="50% 45%"
        aside={<Facts items={facts} />}
      >
        <a href={ask} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask for a price
        </a>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={`${h2} max-w-[12ch]`}>{product.badge ? "Our best seller" : "Why buyers pick it"}</h2>
            {product.details?.map((paragraph) => (
              <p key={paragraph} className={`mt-5 max-w-[38rem] ${body}`}>
                {paragraph}
              </p>
            ))}
            {product.note && <p className="mt-6 max-w-[38rem] rounded-[12px] bg-mist p-5 text-[1.0625rem] leading-relaxed">{product.note}</p>}
          </div>
          <div>
            {product.image && product.atAGlance ? <Facts items={product.atAGlance} /> : <Points items={product.features} columns="" />}
          </div>
        </div>
      </section>

      {product.table && (
        <section className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>Full specifications</h2>
            {product.table.rows.length > 1 ? (
              <>
                <p className="mt-4 text-[1.0625rem] text-ink/75">Swipe the table sideways to see every column.</p>
                <SpecTable headers={product.table.headers} rows={product.table.rows} caption={`${product.name} specifications`} />
              </>
            ) : (
              <SpecTable
                headers={["", product.table.rows[0][0]]}
                rows={product.table.headers.slice(1).map((header, index) => [header, product.table!.rows[0][index + 1]])}
                caption={`${product.name} specifications`}
              />
            )}
          </div>
        </section>
      )}

      {product.compare && (
        <section className="section-y bg-white">
          <div className="container-x">
            <h2 className={h2}>{product.compare.title}</h2>
            <p className={`mt-4 max-w-[36rem] ${body}`}>
              Same clear tubular cell. SAN 200 holds twice the charge, for longer backup or a heavier load.
            </p>
            <SpecTable headers={["", ...product.compare.columns]} rows={product.compare.rows} caption={product.compare.title} />
          </div>
        </section>
      )}

      {product.materials && (
        <section className="section-y bg-white">
          <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 className={`${h2} max-w-[10ch]`}>What it&rsquo;s made of</h2>
            <dl>
              {product.materials.map((item) => (
                <div key={item.title} className="border-t border-ink/20 py-5 first:border-0 first:pt-0 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-8">
                  <dt className={h3}>{item.title}</dt>
                  <dd className={`mt-1.5 sm:mt-0 ${body}`}>{item.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>Where it&rsquo;s used</h2>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 font-display text-[1.625rem] font-bold leading-tight text-royal sm:text-[2.25rem]">
            {product.applications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {product.userBenefits && <Points items={product.userBenefits} />}
        </div>
      </section>

      <Band title="Need these for a tender?" copy="Send the line items and we'll tell you what we can meet." label="Send a tender" href="/contact" />
    </main>
  );
}
