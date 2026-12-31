import { Band, PageHero, Points, SeriesPlates, SpecTable, Steps, gold, h2, body } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";
import { claimSteps, site, warrantyRows } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Battery warranty and claims",
  description:
    "Vijeta battery warranty: 36 months on Gold, 24 months on Silver. What is covered, what is not, and how to claim through your authorised dealer.",
  path: "/warranty",
});

export default function WarrantyPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Warranty"
        path="/warranty"
        title="36 months on Gold, 24 on Silver"
        intro="Claims go through the dealer you bought the battery from. Keep your invoice and warranty card safe."
        aside={<SeriesPlates bare />}
      >
        <a href={`tel:${site.phonePrimary}`} className={gold}>
          Call about a claim
        </a>
      </PageHero>

      <section className="section-y bg-paper">
        <div className="container-x">
          <h2 className={h2}>How to claim</h2>
          <Steps items={claimSteps} />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="container-x grid gap-12 grid-cols-1 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className={h2}>What&rsquo;s covered</h2>
            <p className={`mt-4 max-w-[34rem] ${body}`}>
              Manufacturing defects are covered for the full term. These are not:
            </p>
            <Points items={["Normal wear or misuse", "Physical damage, tampering or broken seals", "Damage from a faulty charger or inverter", "Running the battery without water", "Charging by someone unauthorised"]} />
          </div>
          <div className="min-w-0">
            <h2 className={h2}>Gold and Silver</h2>
            <SpecTable
              caption="Gold and Silver compared"
              headers={["", "Gold", "Silver"]}
              rows={warrantyRows.map((row) => [row.label, row.gold, row.silver])}
            />
            <p className={`mt-5 ${body}`}>These are for vehicle batteries. The SAN 100 cell and our charger have 24 months. For inverters and inverter batteries, ask us before you buy.</p>
          </div>
        </div>
      </section>

      <Band image="/dispatch-packaging-detail.jpg" title="Not sure where to go?" copy="Tell us the battery and your city. We'll point you to the right dealer." label="Ask on WhatsApp" href={site.whatsapp} />
    </main>
  );
}
