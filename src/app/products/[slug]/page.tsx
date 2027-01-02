import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, Cutout, Facts, PageHero, Points, body, gold, h2, h3, heroShot } from "@/components/page/kit";
import { SizeTable } from "@/components/page/SizeTable";
import { industrialProducts } from "@/lib/industrialProducts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industrialProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const product = industrialProducts.find((item) => item.slug === slug);
  if (!product) return {};
  return { title: product.name, description: product.intro, alternates: { canonical: `/products/${slug}` } };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const product = industrialProducts.find((item) => item.slug === slug);
  if (!product) notFound();

  const ask = whatsappLink(`Hi Vijeta Batteries, please send me a price for ${product.name}. We need `);
  const [front, ...closeUps] = product.cutouts ?? [];
  const shown = closeUps.length > 0 || Boolean(product.photos);

  return (
    <main id="main">
      <PageHero
        crumb={product.name}
        path={`/products/${product.slug}`}
        parent={{ label: "All products", href: "/products" }}
        title={product.name}
        intro={product.intro}
        image={front ? undefined : "/products/cells-stacked.jpg"}
        alt="Vijeta cells stacked in the factory"
        aside={front ? <Cutout src={front.src} alt={front.alt} priority sizes="(max-width: 1024px) 90vw, 45vw" className={heroShot} /> : undefined}
      >
        <a href={ask} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask for a price
        </a>
      </PageHero>

      <section className="section-y bg-paper">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={`${h2} max-w-[12ch]`}>{product.badge ? "Our best seller" : "What it does well"}</h2>
            {product.details?.map((paragraph) => (
              <p key={paragraph} className={`mt-5 max-w-[38rem] ${body}`}>
                {paragraph}
              </p>
            ))}
            {product.note && <p className="mt-6 max-w-[38rem] rounded-[12px] bg-mist p-5 text-[1.0625rem] leading-relaxed">{product.note}</p>}
          </div>
          <div>
            {product.image && product.atAGlance ? <Facts items={product.atAGlance} /> : <Points items={product.userBenefits ?? product.features} columns="" />}
          </div>
        </div>
      </section>

      {closeUps.length > 0 && (
        <section className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>Up close</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-6">
              {closeUps.map((view) => (
                <figure key={view.src} className={closeUps.length % 2 ? "max-sm:first:col-span-2" : ""}>
                  <span className="block rounded-[12px] bg-paper p-3 sm:p-6">
                    <Cutout src={view.src} alt={view.alt} sizes="(max-width: 640px) 90vw, 45vw" className="h-56 sm:h-80 lg:h-[30rem]" />
                  </span>
                  <figcaption className="mt-3 max-w-[34rem] text-[1.0625rem]">{view.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.photos && (
        <section className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>Up close</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-6">
              {product.photos.map((photo) => (
                <figure key={photo.src}>
                  <span className="relative block aspect-square overflow-hidden rounded-[12px] bg-ink/10 lg:aspect-[4/3]">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1023px) 90vw, 60vw" className="object-cover" />
                  </span>
                  <figcaption className="mt-3 max-w-[34rem] text-[1.0625rem]">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.table && (
        <section className={`section-y ${shown ? "bg-paper" : "bg-mist"}`}>
          <div className="container-x">
            <h2 className={h2}>{product.table.rows.length > 1 ? "Sizes" : "Specifications"}</h2>
            <SizeTable rows={product.table.rows} name={product.name} />
          </div>
        </section>
      )}

      {(product.materials || product.userBenefits) && (
        <section className={`section-y ${shown || !product.table ? "bg-mist" : "bg-paper"}`}>
          <div className="container-x">
            <h2 className={h2}>What it&rsquo;s made of</h2>
            {product.materials ? (
              <dl className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
                {product.materials.map((item) => (
                  <div key={item.title}>
                    <dt className={h3}>{item.title}</dt>
                    <dd className={`mt-1.5 ${body}`}>{item.copy}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <Points items={product.features} />
            )}
          </div>
        </section>
      )}

      <section className={`section-y ${shown || product.userBenefits ? "bg-paper" : "bg-mist"}`}>
        <div className="container-x">
          <h2 className={h2}>Where it&rsquo;s used</h2>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 font-display text-[1.625rem] font-bold leading-tight text-royal sm:text-[2.25rem]">
            {product.applications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Band image="/dispatch-packaging.jpg" title="Need these for a tender?" copy="Send us the tender or a list of what you need, and where it should go." label="Send a tender" href="/contact" />
    </main>
  );
}
