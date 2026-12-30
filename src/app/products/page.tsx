import Image from "next/image";
import Link from "next/link";
import { whatsappLink } from "@/components/home/whatsapp";
import { Band, PageHero, SeriesPlates, body, gold, h2, h3, textLink } from "@/components/page/kit";
import { homeFamilies } from "@/lib/homeProducts";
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

const homeBattery = homeFamilies[0].photos[0];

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
        title="Our products"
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
          <div className="mt-8 rounded-[12px] bg-mist p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div>
              <h3 className={h3}>Driving an e-rickshaw?</h3>
              <p className={`mt-2 max-w-[42rem] ${body}`}>
                We also supply 12 V, 100 Ah e-rickshaw batteries, 410 x 175 x 270 mm. Four in series make a 48 V set.
              </p>
            </div>
            <a
              href={whatsappLink("Hi VIJETA, I need 12 V 100 Ah e-rickshaw batteries. Which brands do you have, and what is the price for ")}
              target="_blank"
              rel="noopener noreferrer"
              className={`${textLink} mt-2 shrink-0 text-royal`}
            >
              Ask for brand and price
            </a>
          </div>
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
          <div className="mt-8 grid gap-x-16 gap-y-8 lg:mt-12 lg:grid-cols-2 lg:items-center">
            <Link href="/products/inverter-batteries" className="block rounded-[12px] bg-mist p-6 sm:p-10">
              <Image
                src={homeBattery.src}
                alt={homeBattery.alt}
                width={homeBattery.width}
                height={homeBattery.height}
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="mx-auto h-auto w-full max-w-[30rem] mix-blend-multiply"
              />
            </Link>
            <div className="grid gap-10">
              {homeFamilies.map((family) => (
                <div key={family.slug}>
                  <h3 className={h3}>{family.name}</h3>
                  <ul className="mt-3">
                    {family.models.map((model) => (
                      <li key={model.id} className="border-t border-ink/15">
                        <Link
                          href={`/products/${family.slug}#${model.id}`}
                          className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 py-3 text-[1.0625rem] hover:text-royal"
                        >
                          <span className="font-semibold">{model.name}</span>
                          <span className="text-ink/75">{model.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/products/${family.slug}`} className={`${textLink} text-royal`}>
                    Compare {family.name.toLowerCase()}
                  </Link>
                </div>
              ))}
            </div>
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
                <span className={body}>30 V, 10 A float cum boost chargers for 15-cell lead acid banks, wired by hand on our floor.</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <Band title="Can't decide?" copy="Send the make, model and year. We'll confirm the battery and your nearest dealer." label="Ask on WhatsApp" href={site.whatsapp} />
    </main>
  );
}
