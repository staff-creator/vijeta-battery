import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StaticBattery } from "./StaticBattery";

const series = [
  {
    index: "01",
    badge: "Premium",
    name: "Gold Series",
    warranty: "36",
    variant: "gold" as const,
    copy:
      "For cars, SUVs and commercial vehicles that cannot afford a slow morning. A denser grid and higher cranking reserve, built for heavier loads and longer service.",
    specs: [
      { k: "Cranking", v: "High reserve" },
      { k: "Service life", v: "Extended" },
      { k: "Maintenance", v: "Low" },
      { k: "Cover", v: "36 months" },
    ],
    dark: false,
  },
  {
    index: "02",
    badge: "Everyday",
    name: "Silver Series",
    warranty: "24",
    variant: "silver" as const,
    copy:
      "The dependable daily driver. Stable starting power for regular automotive use, with low maintenance and honest value right across its service life.",
    specs: [
      { k: "Cranking", v: "Dependable" },
      { k: "Service life", v: "Everyday" },
      { k: "Maintenance", v: "Low" },
      { k: "Cover", v: "24 months" },
    ],
    dark: true,
  },
];

export function Series({ index = "02" }: { index?: string }) {
  return (
    <section id="series" className="section-y border-b border-line bg-white">
      <div className="container-x">
        <Reveal className="border-t border-navy pt-8">
          <SectionLabel index={index} text="The series" />
        </Reveal>

        <div className="mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="max-w-[16ch] text-[clamp(2.2rem,4.6vw,4rem)]">
              Two series.
              <br />
              One <em className="accent-serif text-royal">standard.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[26rem] lg:text-right">
            <p className="prose-lede">
              Gold for the long haul. Silver for the daily drive. Both built on the same
              line, tested the same way, and covered through authorised dealers.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px border border-line bg-line lg:grid-cols-2">
          {series.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.1} amount={0.12} className="h-full">
              <article
               
                className={`group relative flex h-full flex-col overflow-hidden p-6 sm:p-8 lg:min-h-[34rem] ${
                  item.dark ? "bg-navy text-white" : "bg-white text-ink"
                }`}
              >
                {item.dark ? (
                  <div aria-hidden="true" className="blueprint-dark absolute inset-0 opacity-50" />
                ) : null}

                <div className="relative flex items-start justify-between gap-3 sm:gap-6">
                  <div>
                    <span
                      className={`inline-flex items-center border px-2.5 py-1 eyebrow ${
                        item.dark
                          ? "border-white/25 text-white/70"
                          : "border-ink/15 text-ink/55"
                      }`}
                    >
                      {item.badge}
                    </span>
                    <h3 className="mt-4 font-grotesk text-[1.5rem] font-semibold tracking-tight sm:text-[1.6rem]">
                      {item.name}
                    </h3>
                  </div>
                  <div className="shrink-0 text-right">
                    <p
                      className={`display text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.8] ${
                        item.dark ? "text-white" : "text-royal"
                      }`}
                    >
                      {item.warranty}
                    </p>
                    <p
                      className={`mt-2 eyebrow ${
                        item.dark ? "text-white/55" : "text-ink/45"
                      }`}
                    >
                      Months
                      <br />
                      warranty
                    </p>
                  </div>
                </div>

                <div className="relative flex items-center justify-center py-2 lg:flex-1">
                  <StaticBattery
                    variant={item.variant}
                    className="h-[11.5rem] w-auto sm:h-[15rem] lg:h-[17rem]"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-3 left-1/2 h-px w-40 -translate-x-1/2 ${
                      item.dark ? "bg-white/10" : "bg-ink/10"
                    }`}
                  />
                </div>

                <div className="relative mt-auto">
                  <p
                    className={`max-w-[38ch] text-[0.92rem] leading-relaxed ${
                      item.dark ? "text-white/70" : "text-ink/68"
                    }`}
                  >
                    {item.copy}
                  </p>

                  <dl
                    className={`mt-6 grid grid-cols-2 border-t ${
                      item.dark ? "border-white/12" : "border-line"
                    }`}
                  >
                    {item.specs.map((spec) => (
                      <div
                        key={spec.k}
                        className={`border-b py-2.5 ${
                          item.dark ? "border-white/12" : "border-line"
                        }`}
                      >
                        <dt
                          className={`eyebrow ${
                            item.dark ? "text-white/50" : "text-ink/45"
                          }`}
                        >
                          {spec.k}
                        </dt>
                        <dd className="spec mt-1 text-[0.82rem] font-medium">{spec.v}</dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href="/contact"
                    className={`btn mt-6 w-full ${item.dark ? "btn-light" : "btn-primary"}`}
                  >
                    Enquire about {item.name.replace(" Series", "")}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <p className="eyebrow text-ink/40">
            Not sure which one? Send us the vehicle details.
          </p>
          <Link href="/contact" className="link-arrow">
            Ask our team
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
