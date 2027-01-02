import { GoldSilver } from "@/components/page/GoldSilver";
import Image from "next/image";
import { DealerShelf } from "@/components/dealership/DealerShelf";
import styles from "@/components/dealership/Dealership.module.css";
import questions from "@/components/home/Questions.module.css";
import { Contact } from "@/components/site/Contact";
import { PageHero, body, gold, h2, textLink } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Become a battery dealer",
  description:
    "Sell Vijeta batteries in Madhya Pradesh and central India. Talk to the factory about your area, margins, stock planning and warranty support.",
  path: "/dealership",
});

const benefits = [
  { image: "/origin-indore-unit-crop.jpg", focus: "50% 70%", title: "You deal with the factory", copy: "There's nobody in between. If a batch or a claim needs attention, you call us." },
  { image: "/owner-ajay-kumar-jain-office.jpg", focus: "50% 85%", title: "Your area", copy: "We agree your area with you before you start." },
  { image: "/quality-checking.jpg", focus: "50% 40%", title: "Warranty help", copy: "You test the battery and start the claim. Our team takes it from there." },
  { image: "/inverter-battery.jpg", focus: "50% 80%", title: "Stock that sells", copy: "We plan it around what your customers drive and use, so your money isn't stuck in batteries that sit." },
];

/** From the dealer answers in heritage.ts. */
const steps = [
  { title: "Tell us about your shop", copy: "Your city, what you sell now and roughly how much you sell in a month." },
  { title: "We talk it through", copy: "Area, prices, margins and what to stock, directly with our sales team." },
  { title: "You start selling", copy: "Your stock comes from our factory in Indore, and we help you match each battery to the vehicle." },
];

const answers = [
  { q: "Are you taking new dealers?", a: "Yes, in areas where we have room. Send us your location and we'll tell you." },
  { q: "Is there a minimum order?", a: "It depends on the products you want. Send us your list and we'll confirm." },
  { q: "What margin will I get?", a: "Our sales team will talk prices and margins with you directly." },
  { q: "What happens when a customer has a warranty claim?", a: "They bring you the battery, the invoice and the warranty card. You test it and start the claim, and our team takes it from there." },
];

export default function DealershipPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Dealership"
        path="/dealership"
        title="Sell products by Vijeta at your counter"
        intro="We're adding dealers across central India. If you run a workshop, garage or parts shop, we'd like to hear from you."
        image="/boxes-wide.jpg"
        alt="Stacked cartons ready to leave the Vijeta factory"
      >
        <a href="#enquiry" className={gold}>
          Become a dealer
        </a>
        <a href={`tel:${site.phonePrimary}`} className={`${textLink} justify-center`}>
          Call 94250 74551
        </a>
      </PageHero>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>What you get from us</h2>
          <ul data-own-motion="" className={styles.cards}>
            {benefits.map((item) => (
              <li key={item.title} className={styles.card}>
                <Image src={item.image} alt="" fill sizes="(max-width: 1023px) 100vw, 45vw" style={{ objectPosition: item.focus }} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>Fill your shelf</h2>
          <p className={`mt-4 max-w-[36rem] ${body}`}>Tap what you&apos;d like to stock, then send us the list. We&apos;ll come back with prices.</p>
          <DealerShelf />
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>How to become a dealer</h2>
          <ol className={styles.steps}>
            {steps.map((item, index) => (
              <li key={item.title}>
                <span aria-hidden="true" className={styles.cell} style={{ "--full": (index + 1) / 3 } as React.CSSProperties}>
                  <i />
                  <b>{index + 1}</b>
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <GoldSilver />

      <section className="section-y bg-band">
        <div className="container-x lg:grid lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 className={h2}>What dealers ask us</h2>
          <div className={`${questions.list} lg:!mt-0`}>
            {answers.map((item, at) => (
              <details key={item.q} name="dealer-questions" open={at === 0} className={questions.item}>
                <summary>
                  {item.q}
                  <span aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact
        id="enquiry"
        defaultType="Dealership"
        title="Apply to be a dealer"
        intro="Fill this in or call us. We'll ring you back to talk it through."
      />
    </main>
  );
}
