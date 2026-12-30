import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { StaticBattery } from "./StaticBattery";

const products = [
  {
    tag: "Premium range",
    title: "Gold Series",
    copy: "Powerful starting performance, longer backup and extended battery life for cars, SUVs and commercial vehicles.",
    note: "36 months warranty",
    variant: "gold" as const,
    href: "/products",
  },
  {
    tag: "Everyday range",
    title: "Silver Series",
    copy: "Reliable and cost-effective power for daily automotive use, with stable performance and low maintenance.",
    note: "24 months warranty",
    variant: "silver" as const,
    href: "/products",
  },
  {
    tag: "Heavy duty",
    title: "12V Heavy Duty",
    copy: "Built for trucks, buses and commercial fleets that need dependable cranking, restart after restart.",
    note: "High cranking power",
    variant: "blue" as const,
    href: "/products",
  },
  {
    tag: "Industrial",
    title: "Industrial & Solar",
    copy: "Backup and storage for plants, telecom sites and solar setups that cannot afford a dark hour.",
    note: "In-house tested",
    variant: "blue" as const,
    href: "/contact",
  },
];

export function ProductShowcase() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <Reveal className="grid gap-8 border-t border-navy pt-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-ink/60">
              <span aria-hidden="true" className="h-2 w-2 bg-royal" />
              What we make
            </p>
            <h2 className="mt-5 max-w-[18ch] text-[clamp(2.2rem,4.6vw,4rem)] text-ink">
              Batteries built for{" "}
              <span className="text-brand-gradient">The Way India moves.</span>
            </h2>
          </div>
          <p className="max-w-[34rem] text-[1rem] leading-[1.7] text-ink/60 lg:justify-self-end">
            Lead-acid power for cars, tractors, commercial vehicles and industry —
            manufactured at Vijeta Accumulators and New Technologies and tested unit by unit.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <Link
              key={product.title}
              href={product.href}
              className="group relative flex h-full flex-col bg-white p-6 transition-colors hover:bg-card"
            >
              <span className="flex items-center justify-between">
                <span className="spec text-[0.72rem] text-ink/40">0{index + 1}</span>
                <span className="eyebrow text-royal">{product.tag}</span>
              </span>
              <div className="relative mt-6 flex h-[12rem] items-center justify-center">
                <StaticBattery variant={product.variant} className="h-[9.5rem] w-auto" />
              </div>
              <h3 className="mt-6 text-[1.25rem] text-ink">{product.title}</h3>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-ink/60">{product.copy}</p>
              <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 [margin-top:max(1.5rem,auto)]">
                <span className="spec text-[0.72rem] uppercase tracking-[0.06em] text-ink/55">{product.note}</span>
                <ArrowUpRight className="h-4 w-4 text-royal transition-transform " />
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] brand-gradient opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link href="/products" className="btn btn-primary">
            Explore all batteries
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
