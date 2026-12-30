import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BatteryFinder } from "@/components/home/BatteryFinder";
import { FactoryReel } from "@/components/home/FactoryReel";
import { FourChecks } from "@/components/home/FourChecks";
import { HeroRange } from "@/components/home/HeroRange";
import { PowerBuyers } from "@/components/home/PowerBuyers";
import { PowerCut } from "@/components/home/PowerCut";
import { ProductRange } from "@/components/home/ProductRange";
import { PhoneIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["AutoPartsStore", "LocalBusiness"],
      "@id": `${site.url}/#business`,
      name: "VIJETA Batteries",
      legalName: site.legalName,
      url: site.url,
      image: `${site.url}/og.png`,
      logo: `${site.url}/icon.svg`,
      telephone: site.phonePrimary,
      email: site.email,
      foundingDate: "1988",
      priceRange: "₹₹",
      description: site.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.line1,
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        postalCode: site.address.pin,
        addressCountry: "IN",
      },
      areaServed: { "@type": "Country", name: "India" },
      knowsAbout: [
        "Lead-acid batteries",
        "Car batteries",
        "Tractor batteries",
        "Commercial vehicle batteries",
        "Industrial batteries",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: "VIJETA Batteries",
      publisher: { "@id": `${site.url}/#business` },
      inLanguage: "en-IN",
    },
  ],
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.legalName}, ${site.address.city}`,
)}`;

const h2 = "text-[clamp(2.375rem,5vw,4.25rem)] normal-case leading-[0.98]";
const textLink = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="home-hero bg-royal pt-[76px] text-white">
          <div className="container-x home-hero__grid">
            <div className="pt-7 lg:py-12">
              <h1 className="text-[clamp(2.875rem,5.9vw,5.5rem)] normal-case leading-[0.92]">
                Batteries for <br className="hidden lg:block" />the road, <br className="hidden lg:block" />the home <br className="hidden lg:block" />and the plant
              </h1>
              <p className="mt-4 max-w-[31rem] lg:text-balance text-[1.125rem] leading-snug text-white/90 lg:mt-6 lg:text-[1.375rem]">
                Made in Indore, and <span className="whitespace-nowrap">load-tested</span> before they leave the factory.
              </p>
              <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-7 lg:mt-8">
                <a
                  href="#finder"
                  className="flex min-h-14 items-center justify-center rounded-[8px] bg-sun px-7 text-[1.1875rem] font-semibold text-ink sweep"
                >
                  Find my battery
                </a>
                <Link href="/products" className={`${textLink} min-h-12 justify-center text-[1.0625rem]`}>
                  See all products
                </Link>
              </div>
            </div>
            <HeroRange />
          </div>
        </section>

        <section id="finder" className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>Find the right battery</h2>
            <p className="mb-6 mt-3 text-[1.0625rem] leading-relaxed text-ink/75 lg:mb-8 lg:text-[1.25rem]">
              Tell us what it&rsquo;s for. We&rsquo;ll confirm the one that fits on WhatsApp.
            </p>
            <BatteryFinder />
          </div>
        </section>

        <section id="products" className="section-y bg-white">
          <div className="container-x">
            <h2 className={h2}>Our products</h2>
            <div className="mt-6 lg:mt-9">
              <ProductRange />
            </div>
            <Link href="/products" className={`${textLink} mt-6 text-royal`}>
              See all products
            </Link>
          </div>
        </section>

        <section id="backup" className="section-y bg-royal text-white">
          <PowerCut />
        </section>

        <section className="section-y overflow-hidden bg-white">
          <div className="container-x">
            <h2 className={`${h2} max-w-[14ch]`}>See it being made</h2>
            <p className="mt-4 max-w-[36rem] text-[1.0625rem] leading-relaxed text-ink/75">
              Clips and photos from our own floor in Indore.
            </p>
          </div>
          <FactoryReel />
          <div className="container-x">
            <Link href="/our-work" className={`${textLink} mt-5 text-royal`}>
              Take the full factory tour
            </Link>
          </div>
        </section>

        <section className="section-y bg-mist">
          <FourChecks />
        </section>

        <section className="section-y bg-band text-white">
          <PowerBuyers />
        </section>

        <section className="section-y bg-white">
          <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16">
            <div>
              <h2 className={h2}>Come and see it for yourself</h2>
              <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-relaxed text-ink/75 lg:text-[1.25rem]">
                You can visit the plant before you order. Call first and we&rsquo;ll fix a time.
              </p>
              <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-7">
                <a
                  href={`tel:${site.phonePrimary}`}
                  className="flex min-h-14 items-center justify-center gap-3 rounded-[8px] bg-royal px-6 text-[1.25rem] font-semibold text-white sweep"
                >
                  <PhoneIcon className="h-5 w-5" />
                  Call 94250 74551
                </a>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} justify-center text-royal`}>
                  Get directions
                </a>
              </div>
            </div>
            <figure>
              <div data-tiles="" className="relative aspect-[4/3] overflow-hidden rounded-[12px] lg:aspect-[16/10]">
                <Image
                  src="/origin-indore-unit-crop.jpg"
                  alt="The pink factory gate with the yellow and purple Vijeta Accumulators sign"
                  fill
                  sizes="(max-width: 1023px) 115vw, 760px"
                  className="object-cover object-[0%_50%]"
                />
              </div>
              <figcaption className="mt-3 text-[1.0625rem] leading-snug text-ink/75">
                Look for this gate. {site.address.line1}, near Chandan Nagar Police Station, {site.address.city}.
              </figcaption>
            </figure>
          </div>
        </section>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
