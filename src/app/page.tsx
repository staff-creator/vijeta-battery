import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BatteryFinder } from "@/components/home/BatteryFinder";
import { FactoryReel } from "@/components/home/FactoryReel";
import { HeroFootage } from "@/components/home/HeroFootage";
import { SeriesPlates } from "@/components/page/kit";
import { PhoneIcon } from "@/components/ui/Icons";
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

const buyers = ["NTPC", "POWERGRID", "MP Power Transmission", "Tata Power", "Torrent Power", "Airtel", "BSNL"];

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
                className="flex min-h-14 items-center justify-center rounded-[8px] bg-sun px-7 text-[1.1875rem] font-semibold text-ink transition-colors hover:bg-[#d6b05c] active:bg-[#b98f3c]"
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
          <div className="container-x grid gap-7 lg:grid-cols-[1fr_minmax(0,36rem)] lg:items-center lg:gap-16">
            <div>
              <h2 className={`${h2} max-w-[11ch]`}>Find the right battery</h2>
              <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-relaxed text-ink/75 lg:text-[1.25rem]">
                Tell us what it&rsquo;s for. We&rsquo;ll confirm the one that fits on WhatsApp.
              </p>
            </div>
            <BatteryFinder />
          </div>
        </section>

        <section className="section-y bg-mist">
          <div className="container-x">
            <h2 className={h2}>Gold or Silver</h2>
            <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed text-ink/75">
              Both are built on the same line and tested the same way. Pick by how hard the battery has to work.
            </p>
            <div className="mt-8 sm:mt-10">
              <SeriesPlates />
            </div>
            <Link href="/warranty" className={`${textLink} mt-8 text-royal`}>
              How to claim your warranty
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
          <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[44rem]">
            <Image
              src="/origin-indore-unit.jpg"
              alt="Ajay Kumar Jain outside the Vijeta factory gate in Indore. The sign beside him reads: Contact 94250 74551."
              fill
              sizes="(max-width: 640px) 170vw, (max-width: 1024px) 100vw, 60vw"
              className="object-cover object-[4%_60%]"
            />
          </div>
          <div className="container-x flex flex-col justify-center py-12 lg:px-16 lg:py-20">
            <h2 className={`${h2} max-w-[13ch]`}>The number on this gate is the one you call</h2>
            <p className="mt-5 max-w-[34rem] text-[1.125rem] leading-relaxed text-white/90">
              That&rsquo;s Ajay Kumar Jain. His family has run this plant since 1988, and they still sign off on every
              battery that carries the name.
            </p>
            <a
              href={`tel:${site.phonePrimary}`}
              className="mt-7 flex min-h-14 w-full items-center justify-center gap-3 rounded-[8px] bg-sun px-6 text-[1.25rem] font-semibold text-ink transition-colors hover:bg-[#d6b05c] sm:w-fit"
            >
              <PhoneIcon className="h-5 w-5" />
              Call 94250 74551
            </a>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3 self-center sm:self-start`}>
              Get directions
            </a>
          </div>
        </section>

        <section className="section-y bg-white">
          <div className="container-x grid grid-cols-[minmax(0,1fr)_5.75rem] gap-x-5 sm:grid-cols-[minmax(0,1fr)_8rem] sm:grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,1fr)_10.5rem] lg:gap-x-20">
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
              sizes="(max-width: 640px) 92px, 168px"
              className="h-auto w-full self-center sm:row-span-2"
            />
            <div className="col-span-2 sm:col-span-1">
              <ul aria-label="Companies we have supplied" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[1.375rem] font-semibold leading-tight text-royal sm:text-[1.75rem]">
                {buyers.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
                <Link href="/contact" className="flex min-h-14 items-center justify-center rounded-[8px] bg-royal px-6 text-[1.125rem] font-semibold text-white transition-colors hover:bg-royal-deep">
                  Send a tender
                </Link>
                <Link href="/products/tbs-san-cell" className={`${textLink} justify-center text-royal`}>
                  See the SAN cells
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-sun text-ink">
          <div className="container-x flex flex-col gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:py-16">
            <div>
              <h2 className={h2}>Run a battery shop?</h2>
              <p className="mt-3 max-w-[34rem] text-[1.125rem] leading-snug">
                Sell Vijeta at your counter. We&rsquo;ll talk stock, territory and warranty support.
              </p>
            </div>
            <Link href="/dealership" className="flex min-h-14 items-center justify-center rounded-[8px] bg-ink px-8 text-[1.125rem] font-semibold text-white transition-colors hover:bg-royal">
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
