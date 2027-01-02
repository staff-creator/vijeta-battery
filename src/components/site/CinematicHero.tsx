import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";

/**
 * Home hero, built in code: navy field, heavy condensed headline with the
 * key phrase in sun yellow, two actions, three proof points, and a collage of
 * real VIJETA photography (home, assembly, the cell line). It hands straight
 * into the yellow stats strip below.
 */

const proof = ["Up to 36 Months Warranty", "Built for Indian Conditions", "Longer Service Life"];

const tiles = [
  {
    src: "/hero-lifestyle.webp",
    alt: "A family at home with a VIJETA inverter and battery keeping the lights on",
    label: "Home Power",
    href: "/products/home-inverters",
    className: "col-span-2 aspect-[16/8.2]",
    position: "object-[60%_50%]",
    sizes: "(max-width: 1024px) 92vw, 46vw",
  },
  {
    src: "/about-factory.png",
    alt: "A VIJETA technician assembling a battery on the plant floor",
    label: "Our Work",
    href: "/our-work",
    className: "aspect-[4/3.4]",
    position: "object-[72%_50%]",
    sizes: "(max-width: 1024px) 46vw, 23vw",
  },
  {
    src: "/our-work/process-poster-v2.jpg",
    alt: "Rows of finished lead-acid cells on the VIJETA line",
    label: "Tested unit by unit",
    href: "/technology",
    className: "aspect-[4/3.4]",
    position: "object-center",
    sizes: "(max-width: 1024px) 46vw, 23vw",
  },
];

function Bolt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 44" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.5 1 3 25.5h11.5L11 43l20-26.5H19L20.5 1Z" />
    </svg>
  );
}

export function CinematicHero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy pt-[76px] text-white">
      {/* Logo blue-to-green band along the bottom edge. */}
      <span aria-hidden="true" className="brand-gradient absolute inset-x-0 bottom-0 z-10 h-1.5" />
      {/* Oversized bolt watermark: the brand mark used as texture. */}
      <Bolt className="pointer-events-none absolute -left-[6%] top-[8%] h-[118%] w-auto text-white/[0.045]" />

      <div className="container-x relative grid items-center gap-12 pb-14 pt-12 sm:pt-16 lg:min-h-[min(86svh,760px)] lg:grid-cols-[1.12fr_1fr] lg:gap-12 lg:pb-16 lg:pt-14">
        <div>
          <p className="hero-in eyebrow flex items-center gap-3 text-sun">
            <Bolt className="h-3.5 w-auto" />
            VIJETA Batteries · Est. 1987
          </p>

          <h1
            className="hero-in mt-6 whitespace-nowrap text-[clamp(2.6rem,5.6vw,5.5rem)] leading-[0.92] text-white"
            style={{ animationDelay: "0.06s" }}
          >
            Power beyond
            <br />
            the{" "}
            <span className="relative inline-block text-sun">
              power cut.
              <svg
                viewBox="0 0 300 18"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="hero-swoosh absolute -bottom-[0.2em] left-[2%] h-[0.2em] w-[96%] text-sun"
              >
                <path d="M3 13C70 5 170 2 297 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" pathLength={1} />
              </svg>
            </span>
          </h1>

          <p
            className="hero-in mt-9 max-w-[30rem] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-[1.55] text-white/80"
            style={{ animationDelay: "0.12s" }}
          >
            Reliable inverter batteries that keep your home running, even when the grid goes down.
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.18s" }}>
            <Link href="/products" className="btn btn-sun px-6 py-[1.05rem] text-[0.95rem]">
              Explore batteries
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/dealership" className="btn btn-ghost px-6 py-[1.05rem] text-[0.95rem] text-white">
              Become a dealer
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <ul
            className="hero-in mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6"
            style={{ animationDelay: "0.24s" }}
          >
            {proof.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[0.95rem] font-medium text-white/85">
                <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-sun text-ink">
                  <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
                    <path d="m2.5 6.2 2.2 2.2 4.8-4.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {tiles.map((tile, index) => (
            <Link
              key={tile.src}
              href={tile.href}
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              className={`hero-in group relative block overflow-hidden rounded-[6px] bg-navy ring-1 ring-white/15 ${tile.className}`}
            >
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                priority
                sizes={tile.sizes}
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${tile.position}`}
              />
              <span className="absolute bottom-0 left-0 flex items-center gap-3 bg-navy/90 py-2 pl-3.5 pr-2 sm:py-2.5 sm:pl-4">
                <span className="text-[0.95rem] font-semibold leading-tight text-white sm:text-[1.02rem]">
                  {tile.label}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] bg-sun text-ink transition-colors group-hover:bg-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
