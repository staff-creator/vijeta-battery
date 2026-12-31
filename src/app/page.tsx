import type { Metadata } from "next";
import Link from "next/link";
import { BatteryFinder } from "@/components/home/BatteryFinder";
import { DealerStrip } from "@/components/home/DealerStrip";
import { FactoryReel } from "@/components/home/FactoryReel";
import { HeroSlider } from "@/components/home/HeroSlider";
import { OrderChat } from "@/components/home/OrderChat";
import { Papers } from "@/components/home/Papers";
import { PowerBuyers } from "@/components/home/PowerBuyers";
import { ProductStage } from "@/components/home/ProductStage";
import { Questions } from "@/components/home/Questions";
import { SectionHead } from "@/components/home/SectionHead";
import { Symptoms } from "@/components/home/Symptoms";
import { StateMap } from "@/components/work/StateMap";
import { Visit } from "@/components/home/Visit";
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

export default function Home() {
  return (
    <>
      <main id="main">
        <HeroSlider />

        <section id="finder" className="section-y bg-mist">
          <SectionHead title="Find the right battery">Tap what it&rsquo;s for and send it to us on WhatsApp.</SectionHead>
          <div className="container-x mt-7 lg:mt-10">
            <BatteryFinder />
          </div>
        </section>

        <section className="section-y bg-band">
          <Symptoms />
        </section>

        <section id="products" className="section-y bg-paper">
          <SectionHead title="Our products" />
          <div className="mt-7 lg:mt-10">
            <ProductStage />
          </div>
          <p className="mt-5 text-center">
            <Link href="/products" className="inline-flex min-h-11 items-center text-[1.125rem] font-semibold text-royal underline underline-offset-4">
              See all products
            </Link>
          </p>
        </section>

        <section className="section-y bg-mist">
          <OrderChat />
        </section>

        <section className="section-y overflow-hidden bg-band">
          <SectionHead title="See it being made">A look around our factory in Indore.</SectionHead>
          <FactoryReel />
        </section>

        <section className="section-y bg-paper">
          <Papers />
        </section>

        <section className="section-y bg-tile">
          <PowerBuyers />
        </section>

        <section className="section-y bg-paper">
          <SectionHead title="State boards in six states">Made in Indore, running in substations from Gujarat to Bihar. Tap a state.</SectionHead>
          <StateMap />
        </section>

        <DealerStrip />

        <section className="section-y bg-paper">
          <Questions />
        </section>

        <Visit />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
