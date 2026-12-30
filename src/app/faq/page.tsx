import { FAQ } from "@/components/site/FAQ";
import { Band, PageHero, gold, textLink } from "@/components/page/kit";
import { faqItems } from "@/lib/heritage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Battery questions answered",
  description:
    "Answers on tubular, flat-plate and VRLA batteries, working out backup, tenders and GeM, warranty claims, topping up, old batteries and dealerships.",
  path: "/faq",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${site.url}/#faq`,
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FAQPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Questions"
        path="/faq"
        title="Questions we get every day"
        intro="Battery types and sizes, tenders, warranty, care and dealerships. Pick a topic, then tap a question."
        image="/quality-checking.jpg"
        alt="Workers fitting plates into battery cells at the Vijeta factory"
        focus="50% 35%"
      >
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className={gold}>
          Ask on WhatsApp
        </a>
        <a href={`tel:${site.phonePrimary}`} className={`${textLink} justify-center`}>
          Call 94250 74551
        </a>
      </PageHero>
      <FAQ />
      <Band title="Didn't find it?" copy="Tell us the vehicle, the city and what you need. We'll answer you directly." label="Ask our team" href="/contact" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </main>
  );
}
