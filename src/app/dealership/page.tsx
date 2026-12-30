import Image from "next/image";
import { Contact } from "@/components/site/Contact";
import { PageHero, body, gold, h2, h3, textLink } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Become a battery dealer",
  description:
    "Sell Vijeta batteries in Madhya Pradesh and central India. Talk to the factory about territory, margins, stock planning and warranty support.",
  path: "/dealership",
});

const benefits = [
  {
    title: "Your territory",
    copy: "We talk through your area, the vehicles your customers run and the stock mix that suits your shop.",
  },
  {
    title: "Stock planning",
    copy: "Gold and Silver, six applications and the fast-moving sizes. We plan it with you, so your money isn't stuck in slow stock.",
  },
  {
    title: "Warranty support",
    copy: "Your customers bring the claim to you, and you deal directly with our team.",
  },
  {
    title: "A direct line to the plant",
    copy: "You deal with the factory itself. If a batch or a claim needs attention, call us.",
  },
];

export default function DealershipPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Dealership"
        path="/dealership"
        title="Sell Vijeta at your counter"
        intro="We're adding dealers across central India. If you run a workshop, garage or parts shop, let's talk territory, margins and stock."
        image="/dispatch-packaging.jpg"
        alt="Stacked cartons ready to leave the Vijeta factory"
      >
        <a href="#enquiry" className={gold}>
          Become a dealer
        </a>
        <a href={`tel:${site.phonePrimary}`} className={`${textLink} justify-center`}>
          Call 94250 74551
        </a>
      </PageHero>

      <section className="section-y bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className={`${h2} max-w-[11ch]`}>What you get from us</h2>
          <dl>
            {benefits.map((item) => (
              <div key={item.title} className="border-t border-ink/20 py-6 first:border-0 first:pt-0 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-8">
                <dt className={h3}>{item.title}</dt>
                <dd className={`mt-2 sm:mt-0 ${body}`}>{item.copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-royal text-white lg:grid lg:grid-cols-2">
        <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]">
          <Image src="/inverter-battery.jpg" alt="A finished Vijeta inverter battery outside the factory" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover object-[50%_60%]" />
        </div>
        <div className="flex flex-col justify-center px-5 py-12 sm:px-10 lg:px-16">
          <h2 className={`${h2} max-w-[14ch]`}>One maker, most of what your customers ask for</h2>
          <p className="mt-5 max-w-[34rem] text-[1.125rem] leading-relaxed text-white/90">
            Cars, tractors, rickshaws, trucks, home inverters and chargers, all from one supplier.
          </p>
        </div>
      </section>

      <Contact
        id="enquiry"
        defaultType="Dealership"
        title="Tell us about your shop"
        intro="Send your city, the kind of shop you run and what you stock today. We'll reply about territory, series and stock."
      />
    </main>
  );
}
