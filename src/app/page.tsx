import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BatteryFinder } from "@/components/home/BatteryFinder";
import { FactoryReel } from "@/components/home/FactoryReel";
import { HeroFootage } from "@/components/home/HeroFootage";
import { Cutout } from "@/components/page/kit";
import { PhoneIcon } from "@/components/ui/Icons";
import { homeFamilies } from "@/lib/homeProducts";
import { site } from "@/lib/site";
import sanCell from "../../public/finder/san-cell.webp";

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

const [batteries, inverters] = homeFamilies.map((family) =>
  family.models.map((model) => ({
    name: family.slug === "inverter-batteries" ? `${model.name} battery` : `${model.name} inverter`,
    line: model.summary,
    // The 880 VA reads better from the front at this size.
    photo: model.id === "880va" ? family.hero : model.photo,
    href: `/products/${family.slug}#${model.id}`,
  })),
);

const products = [
  ...batteries,
  {
    name: "Vehicle batteries",
    line: "Cars, tractors, rickshaws and trucks",
    photo: { src: "/finder/car-suv.webp", alt: "A car, one of the vehicles Vijeta makes batteries for" },
    href: "/products#vehicles",
  },
  ...inverters,
  {
    name: "SAN 100 cell",
    line: "2 V, for industry and solar",
    photo: { src: "/products/san-100-front.webp", alt: "Vijeta SAN 100 cell in its clear container" },
    href: "/products/tbs-san-cell",
  },
  {
    name: "Battery charger",
    line: "30 V, 10 A, for 15-cell banks",
    photo: { src: "/products/charger-front.webp", alt: "Front panel of the Vijeta 30 V, 10 A charger" },
    href: "/chargers",
  },
];

const buyers = [
  { name: "NTPC", file: "ntpc", width: 480, height: 251, size: "h-14 sm:h-[4.5rem]" },
  { name: "POWERGRID", file: "powergrid", width: 480, height: 143, size: "h-11 sm:h-14" },
  { name: "MP Poorv Kshetra Vidyut Vitaran", file: "mpez", width: 337, height: 337, size: "h-[4.5rem] sm:h-24" },
  { name: "Tata Power", file: "tata-power", width: 480, height: 290, size: "h-[4rem] sm:h-20" },
  { name: "Torrent Power", file: "torrent-power", width: 480, height: 148, size: "h-11 sm:h-14" },
  { name: "Adani", file: "adani", width: 480, height: 164, size: "h-10 sm:h-[3.25rem]" },
  { name: "Reliance Power", file: "reliance-power", width: 480, height: 147, size: "h-10 sm:h-[3.25rem]" },
  { name: "Airtel", file: "airtel", width: 480, height: 484, size: "h-16 sm:h-20" },
  { name: "BSNL", file: "bsnl", width: 480, height: 171, size: "h-12 sm:h-16" },
];

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.legalName}, ${site.address.city}`,
)}`;

const h2 = "text-[clamp(2.375rem,5vw,4.25rem)] normal-case leading-[0.98]";
const textLink = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="flex flex-col bg-royal pt-[76px] text-white sm:relative sm:min-h-[min(100svh,56rem)] sm:justify-end">
          <div className="relative h-[clamp(15rem,40svh,24rem)] max-sm:[@media(max-height:700px)]:h-[9rem] sm:absolute sm:inset-0 sm:top-[76px] sm:h-auto">
            <HeroFootage />
          </div>
          <div className="relative bg-royal px-5 pb-8 pt-6 sm:w-[min(88vw,42rem)] sm:rounded-tr-[1.5rem] sm:px-[clamp(1.25rem,4vw,3.5rem)] sm:pb-12 sm:pt-10">
            <h1 className="text-[clamp(2.875rem,6vw,5.25rem)] normal-case leading-[0.92]">
              Batteries made in Indore since 1988
            </h1>
            <p className="mt-4 max-w-[32rem] text-[1.125rem] leading-snug text-white/90 sm:text-[1.25rem]">
              For cars, tractors, trucks, homes and industry. Every one is load-tested before it leaves this floor.
            </p>
            <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-7">
              <a
                href="#finder"
                className="flex min-h-14 items-center justify-center rounded-[8px] bg-sun px-7 text-[1.1875rem] font-semibold text-ink sweep"
              >
                Find my battery
              </a>
              <Link href="/products" className={`${textLink} min-h-12 justify-center text-[1.0625rem]`}>
                Browse all batteries
              </Link>
            </div>
          </div>
        </section>

        <section id="finder" className="section-y bg-white">
          <div className="container-x">
            <h2 className={h2}>Find the right battery</h2>
            <p className="mb-6 mt-3 text-[1.0625rem] leading-relaxed text-ink/75 lg:mb-8 lg:text-[1.25rem]">
              Tell us what it&rsquo;s for. We&rsquo;ll confirm the one that fits on WhatsApp.
            </p>
            <BatteryFinder />
          </div>
        </section>

        <section id="products" className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>Our products</h2>
            <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 lg:mt-10 lg:grid-cols-4 lg:gap-y-10">
              {products.map((product) => (
                <li key={product.name}>
                  <Link href={product.href} className="block hover:text-royal">
                    <span className="block rounded-[12px] bg-white p-4 sm:p-6">
                      <Cutout src={product.photo.src} alt={product.photo.alt} sizes="(max-width: 1024px) 45vw, 300px" className="h-32 sm:h-48" />
                    </span>
                    <span className="mt-3 block font-display text-[1.25rem] font-bold leading-tight sm:text-[1.5rem]">{product.name}</span>
                    <span className="mt-1 block text-[1rem] leading-snug text-ink/75 sm:text-[1.0625rem]">{product.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/products" className={`${textLink} mt-6 text-royal`}>
              See all products
            </Link>
          </div>
        </section>

        <section className="section-y overflow-hidden bg-white">
          <div className="container-x">
            <h2 className={`${h2} max-w-[14ch]`}>See it being made</h2>
            <p className="mt-4 max-w-[36rem] text-[1.0625rem] leading-relaxed text-ink/75">
              This is our own floor in Indore. Every battery is charged and load-tested here before it goes out.
            </p>
          </div>
          <FactoryReel />
          <div className="container-x">
            <Link href="/our-work" className={`${textLink} mt-5 text-royal`}>
              Take the full factory tour
            </Link>
          </div>
        </section>

        <section className="bg-royal text-white lg:grid lg:grid-cols-2">
          <div className="relative overflow-hidden aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[44rem]">
            <Image
              src="/origin-indore-unit.jpg"
              alt="Ajay Kumar Jain outside the Vijeta factory in Indore"
              fill
              sizes="(max-width: 640px) 170vw, (max-width: 1024px) 100vw, 60vw"
              className="object-cover object-[4%_60%]"
            />
          </div>
          <div className="container-x flex flex-col justify-center py-12 lg:px-16 lg:py-20">
            <h2 className={`${h2} max-w-[13ch]`}>Run by the same family since 1988</h2>
            <p className="mt-5 max-w-[34rem] text-[1.125rem] leading-relaxed text-white/90">
              Ajay Kumar Jain and his family still sign off on every battery that carries the Vijeta name.
            </p>
            <a
              href={`tel:${site.phonePrimary}`}
              className="mt-7 flex min-h-14 w-full items-center justify-center gap-3 rounded-[8px] bg-sun px-6 text-[1.25rem] font-semibold text-ink sweep sm:w-fit"
            >
              <PhoneIcon className="h-5 w-5" />
              Call 94250 74551
            </a>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3 self-center sm:self-start`}>
              Get directions
            </a>
          </div>
        </section>

        <section className="section-y overflow-hidden bg-white">
          <div className="container-x grid grid-cols-[minmax(0,1fr)_5.75rem] items-center gap-x-5 gap-y-7 sm:grid-cols-[minmax(0,1fr)_7rem] lg:gap-x-20">
            <div>
              <h2 className={`${h2} max-w-[15ch]`}>Power companies buy from us too</h2>
              <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink/75">
                Our SAN cells back up substations, plants and telecom sites. Send us the tender and we&rsquo;ll tell you
                which clauses we can meet.
              </p>
            </div>
            <Image
              src={sanCell}
              alt="A Vijeta SAN cell in its clear container"
              sizes="112px"
              className="h-auto w-full sm:row-span-2"
            />
            <div className="col-span-2 flex flex-col gap-3 sm:col-span-1 sm:flex-row sm:items-center sm:gap-7">
              <Link href="/contact" className="flex min-h-14 items-center justify-center rounded-[8px] bg-royal px-6 text-[1.125rem] font-semibold text-white sweep">
                Send a tender
              </Link>
              <Link href="/products/tbs-san-cell" className={`${textLink} justify-center text-royal`}>
                See the SAN cells
              </Link>
            </div>
          </div>
          <div className="mt-10 lg:mt-14">
            <div className="logo-strip">
              {[false, true].map((copy) => (
                <ul
                  key={String(copy)}
                  data-own-motion=""
                  aria-hidden={copy || undefined}
                  aria-label={copy ? undefined : "Companies we have supplied"}
                  className="flex shrink-0 flex-wrap items-center gap-x-12 pr-12 motion-safe:flex-nowrap sm:gap-x-20 sm:pr-20"
                >
                  {buyers.map((buyer) => (
                    <li key={buyer.name} className="shrink-0">
                      <Image
                        src={`/clients/${buyer.file}.png`}
                        alt={copy ? "" : buyer.name}
                        width={buyer.width}
                        height={buyer.height}
                        loading="eager"
                        sizes="220px"
                        className={`w-auto ${buyer.size}`}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        <section data-band className="bg-sun text-ink">
          <div className="container-x flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16">
            <div>
              <h2 className={h2}>Run a battery shop?</h2>
              <p className="mt-3 max-w-[34rem] text-[1.125rem] leading-snug">
                Sell Vijeta at your counter. We&rsquo;ll talk stock, territory and warranty support.
              </p>
            </div>
            <Link href="/dealership" className="flex min-h-14 items-center justify-center rounded-[8px] bg-ink px-8 text-[1.125rem] font-semibold text-white sweep [--sweep:#0448c0]">
              Become a dealer
            </Link>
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
