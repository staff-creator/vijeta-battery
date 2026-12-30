import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, PageHero, SeriesPlates, body, gold, h2, h3, textLink } from "@/components/page/kit";
import { getGroupHref, homePowerGroups } from "@/lib/homePower";
import { industrialProducts } from "@/lib/industrialProducts";
import { pageMetadata } from "@/lib/seo";
import { categories, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Batteries & applications",
  description:
    "Explore VIJETA Gold (36 months) and Silver (24 months) series, and batteries for cars, tractors, rickshaws, trucks, industry and solar.",
  path: "/products",
});

const vehicles = [
  { title: "Car & SUV", image: "/finder/car-suv.webp" },
  { title: "Tractor", image: "/finder/tractor.webp" },
  { title: "Auto rickshaw", image: "/finder/auto-rickshaw.webp" },
  { title: "Commercial & HCV", image: "/finder/commercial.webp" },
].map((item) => ({ ...item, copy: categories.find((category) => category.title === item.title)?.copy ?? "" }));

const homePhotos: Record<string, string> = {
  "home-inverters": "/home-inverter.jpg",
  "inverter-batteries": "/inverter-battery.jpg",
};

// Kept off this page at the client's request; their own pages stay live.
const hidden = new Set(["ndp-tubular", "plante-range"]);
const cells = industrialProducts.filter((product) => product.slug.includes("san"));
const ranges = industrialProducts.filter((product) => !product.slug.includes("san") && !hidden.has(product.slug));

export default function ProductsPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Products"
        path="/products"
        title="Everything we make"
        intro="Batteries for vehicles, homes and industry, plus the inverters and chargers that go with them."
        image="/inverter-battery.jpg"
        alt="A finished Vijeta inverter battery outside the factory"
        focus="50% 62%"
      >
        <Link href="/#finder" className={gold}>
          Find my battery
        </Link>
        <nav aria-label="On this page" className="flex justify-center gap-6">
          <a href="#vehicles" className={textLink}>Vehicles</a>
          <a href="#home" className={textLink}>Home</a>
          <a href="#industry" className={textLink}>Industry</a>
        </nav>
      </PageHero>

      <section id="vehicles" className="section-y bg-white">
        <div className="container-x">
          <h2 className={h2}>For vehicles</h2>
          <ul className="mt-6 grid gap-x-12 lg:mt-10 lg:grid-cols-2">
            {vehicles.map((item) => (
              <li key={item.title} className="border-t border-ink/15 [&:first-child]:border-0 lg:[&:nth-child(2)]:border-0">
                <a
                  href={whatsappLink(`Hi VIJETA, I need a battery for: ${item.title}. My vehicle is `)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[7.5rem_1fr] items-center gap-5 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8"
                >
                  <span className="relative block aspect-[4/3] rounded-[12px] bg-mist">
                    <Image src={item.image} alt="" fill sizes="(max-width: 640px) 120px, 192px" className="object-contain p-2.5" />
                  </span>
                  <span>
                    <span className={`block ${h3}`}>{item.title}</span>
                    <span className="mt-1.5 block text-[1rem] leading-snug text-ink/75">{item.copy}</span>
                    <span className="mt-2 block font-semibold text-royal underline underline-offset-4">Ask for a price</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="series" className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>Gold or Silver</h2>
          <p className={`mb-8 mt-4 max-w-[34rem] sm:mb-10 ${body}`}>
            Vehicle batteries come in two series, built on the same line and tested the same way.
          </p>
          <SeriesPlates />
        </div>
      </section>

      <section id="home" className="section-y bg-white">
        <div className="container-x">
          <h2 className={h2}>For homes</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 lg:mt-12 lg:grid-cols-2">
            {homePowerGroups.map((group) => {
              const photo = homePhotos[group.slug];
              return (
                <Link
                  key={group.slug}
                  href={getGroupHref(group)}
                  className={photo ? "block" : "block rounded-[12px] bg-royal p-6 text-white sm:p-10 lg:col-span-2"}
                >
                  {photo && (
                    <span className="relative mb-4 block aspect-[4/3] overflow-hidden rounded-[12px] bg-ink/10">
                      <Image src={photo} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[50%_60%]" />
                    </span>
                  )}
                  <span className={`block ${h3}`}>{group.name}</span>
                  <span className={`mt-1.5 block max-w-[36rem] text-[1.0625rem] leading-relaxed ${photo ? "text-ink/75" : "text-white/90"}`}>
                    {group.intro}
                  </span>
                  <span className={`${textLink} mt-1 ${photo ? "text-royal" : ""}`}>See {group.series.length} models</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="industry" className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>For industry</h2>
          <p className={`mt-4 max-w-[36rem] ${body}`}>
            Tubular cells for substations, plants, solar and telecom. The clear SAN case lets your team check the plates and acid level without opening anything.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:mt-12">
            {cells.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`} className="block">
                <span className="relative block aspect-[3/4] overflow-hidden rounded-[12px] bg-ink/10 lg:aspect-[4/3]">
                  {product.image && <Image src={product.image} alt={`${product.name} cell`} fill sizes="(max-width: 1024px) 50vw, 640px" className="object-cover object-[50%_55%]" />}
                </span>
                <span className={`mt-4 block ${h3}`}>{product.name}</span>
                <span className="mt-1 block text-[1.0625rem] leading-snug text-ink/75">{product.atAGlance?.[1].value}</span>
                <span className={`${textLink} text-royal`}>See the specs</span>
              </Link>
            ))}
          </div>
          <ul className="mt-10">
            {ranges.map((product) => (
              <li key={product.slug} className="border-t border-ink/20">
                <Link href={`/products/${product.slug}`} className="grid gap-1 py-6 hover:text-royal lg:grid-cols-[22rem_1fr] lg:gap-10">
                  <span className={h3}>{product.name}</span>
                  <span className={body}>{product.intro}</span>
                </Link>
              </li>
            ))}
            <li className="border-t border-ink/20">
              <Link href="/chargers" className="grid gap-1 py-6 hover:text-royal lg:grid-cols-[22rem_1fr] lg:gap-10">
                <span className={h3}>Chargers</span>
                <span className={body}>Wired by hand on our floor for dealers, fleets and industrial sites.</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <Band title="Can't decide?" copy="Send the make, model and year. We'll confirm the battery and your nearest dealer." label="Ask on WhatsApp" href={site.whatsapp} />
    </main>
  );
}
