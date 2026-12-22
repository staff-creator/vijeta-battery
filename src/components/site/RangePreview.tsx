import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bolt } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { StaticBattery } from "./StaticBattery";

const applications = [
  {
    image: "/applications/car-suv.jpeg",
    category: "Automotive",
    title: "Car & SUV",
    copy: "Reliable starting power for petrol, diesel and CNG vehicles, from everyday commutes to long journeys.",
    benefits: ["Quick & reliable start", "Up to 36 months cover"],
  },
  {
    image: "/applications/tractor.jpeg",
    category: "Agriculture",
    title: "Tractor",
    copy: "Dependable cranking power for demanding agricultural work, long field hours and tough conditions.",
    benefits: ["High cranking power", "Built for heavy load"],
  },
  {
    image: "/applications/auto-rickshaw.jpeg",
    category: "Urban Mobility",
    title: "Auto Rickshaw",
    copy: "Reliable power for everyday three-wheeler operations, from early starts to busy daily routes.",
    benefits: ["Vibration resistant", "Low maintenance"],
  },
  {
    image: "/applications/commercial.jpeg",
    category: "Commercial",
    title: "Commercial & HCV",
    copy: "Dependable battery performance for trucks, buses and commercial vehicles operating under demanding conditions.",
    benefits: ["High durability", "Longer backup"],
  },
];

function ShieldIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M10 2.3 16.5 5v5.1c0 4-2.7 6.5-6.5 7.6-3.8-1.1-6.5-3.6-6.5-7.6V5L10 2.3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="m7.2 10 1.9 1.9 3.8-3.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LifeIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
      <circle cx="10" cy="10" r="7.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 6v4.3l2.8 1.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WarrantyIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="m10 2 2.1 1.5 2.6-.2.8 2.5 2.1 1.5-1 2.5 1 2.5-2.1 1.5-.8 2.5-2.6-.2L10 18l-2.1-1.5-2.6.2-.8-2.5L2.4 12.7l1-2.5-1-2.5 2.1-1.5.8-2.5 2.6.2L10 2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M7.6 10.1 9.3 12l3.2-3.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const benefits = [
  { icon: <Bolt className="h-5 w-5" />, label: "Strong Starting Power" },
  { icon: <ShieldIcon />, label: "Built for Indian Conditions" },
  { icon: <LifeIcon />, label: "Longer Service Life" },
  { icon: <WarrantyIcon />, label: "Up to 36 Months Warranty" },
];

export function RangePreview() {
  return (
    <section id="range" className="section-y bg-white">
      <div className="container-x">
        <Reveal className="grid gap-8 border-t border-ink pt-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-ink/60">
              <span aria-hidden="true" className="h-2 w-2 bg-royal" />
              Applications
            </p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.6vw,4rem)] text-ink">
              Powering Every <span className="text-royal">Journey.</span>
            </h2>
            <p className="mt-3 font-display text-[1.15rem] font-medium text-ink/70">
              One <span className="text-royal">Trusted</span> Battery Brand.
            </p>
          </div>
          <p className="max-w-[34rem] text-[1rem] leading-[1.7] text-ink/60 lg:justify-self-end">
            From everyday cars to heavy-duty vehicles, Vijeta Batteries delivers
            dependable starting power, reliable performance and lasting confidence for
            every journey.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {applications.map((item, index) => (
            <div key={item.title} className="h-full">
              <Link
                href="/products"
                className="group relative flex h-full min-h-[28rem] flex-col bg-white p-5 transition-colors hover:bg-card sm:p-6"
              >
                <div className="relative flex h-[11rem] w-full items-center justify-center gap-1 overflow-hidden border border-line bg-white px-2 sm:h-[11.5rem]">
                  <div className="relative h-full w-[70%]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 24vw"
                      className={`object-contain p-1 mix-blend-multiply ${
                        index === 2 ? "application-card__image--bright" : ""
                      }`}
                      priority={index === 0}
                    />
                  </div>
                  <span className="flex h-[5.2rem] w-[4.6rem] shrink-0 items-center justify-center">
                    <StaticBattery variant="blue" className="h-[5rem] w-auto" />
                  </span>
                </div>

                <span className="mt-5 eyebrow text-royal">
                  {item.category}
                </span>

                <h3 className="mt-2 text-[1.35rem] text-ink">
                  {item.title}
                </h3>

                <p className="mt-2 text-[0.84rem] leading-relaxed text-ink/55">{item.copy}</p>

                <span className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
                  <span className="flex flex-col gap-1.5">
                    {item.benefits.map((benefit) => (
                      <span key={benefit} className="flex items-center gap-2 text-[0.76rem] font-medium text-ink/65">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-royal" />
                        {benefit}
                      </span>
                    ))}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-royal transition-colors group-hover:border-royal group-hover:bg-royal group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </span>
              </Link>
            </div>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => (
              <div key={item.label} className="flex items-center gap-3 bg-white px-5 py-4 text-ink/70">
                <span className="text-royal">{item.icon}</span>
                <span className="font-sans text-[0.85rem] font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
