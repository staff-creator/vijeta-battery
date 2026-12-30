import Image from "next/image";
import Link from "next/link";
import { Clip } from "@/components/page/Clip";
import { Band, PageHero, body, gold, h2 } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Factory tour in Indore",
  description:
    "Watch Vijeta batteries being made in Indore: plates joined by hand, cells fitted and stacked, the machines that seal the cases and the bench where chargers are wired.",
  path: "/our-work",
});

const stops = [
  {
    title: "Plates are joined by hand",
    copy: "Finished plates are stacked, matched and welded together into the group that sits inside each cell.",
    src: "/home/plates.mp4",
    poster: "/home/plates.jpg",
    focus: "60% 40%",
  },
  {
    title: "Cells are lined up and fitted",
    copy: "Rows of clear cells are fitted and checked one after another on the assembly floor.",
    src: "/our-work/assembly-v2.mp4",
    poster: "/our-work/assembly-poster-v2.jpg",
    focus: "60% 50%",
  },
  {
    title: "Finished cells are stacked",
    copy: "You can see the plates through the case, so a problem shows before the cell leaves us.",
    src: "/our-work/process-v2.mp4",
    poster: "/our-work/process-poster-v2.jpg",
    focus: "50% 50%",
  },
];

export default function OurWorkPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Our work"
        path="/our-work"
        title="Walk the factory floor"
        intro="Short clips and photos from our plant in Indore: the plates, the cells, the machines and the chargers."
        clip="/our-work/hero-v2.mp4"
        image="/our-work/hero-poster-v2.jpg"
        alt="The Vijeta assembly hall in Indore"
        focus="45% 50%"
      >
        <a href="#floor" className={gold}>
          Start the tour
        </a>
      </PageHero>

      <div id="floor" className="scroll-mt-[var(--nav-h)] bg-white">
        {stops.map((stop, index) => (
          <section key={stop.title} className="lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center">
            <Clip
              src={stop.src}
              poster={stop.poster}
              label={stop.title}
              focus={stop.focus}
              sizes="(max-width: 1024px) 130vw, 60vw"
              className={`relative aspect-[4/3] lg:aspect-[16/10] ${index % 2 ? "lg:order-2" : ""}`}
            />
            <div className="px-5 pb-12 pt-6 sm:px-10 lg:px-16 lg:py-10">
              <h2 className={`${h2} max-w-[12ch]`}>{stop.title}</h2>
              <p className={`mt-4 max-w-[30rem] ${body}`}>{stop.copy}</p>
            </div>
          </section>
        ))}
      </div>

      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>The machines</h2>
          <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[1.9fr_1fr]">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-ink/10 lg:aspect-auto lg:h-[36rem]">
                <Image src="/our-work/machinery-conveyor.jpg" alt="Control panel and conveyor on a Vijeta production machine" fill sizes="(max-width: 1024px) 100vw, 65vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-[1.0625rem] font-semibold">Control panel and conveyor line</figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-ink/10 lg:aspect-auto lg:h-[36rem]">
                <Image src="/our-work/machinery-sealmach.jpg" alt="Battery sealing press on the Vijeta factory floor" fill sizes="(max-width: 1024px) 100vw, 35vw" className="object-cover object-[50%_40%]" />
              </div>
              <figcaption className="mt-3 text-[1.0625rem] font-semibold">The press that seals the case</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-royal text-white lg:grid lg:grid-cols-2">
        <div className="relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]">
          <Image src="/our-work/charger-bench.jpg" alt="A Vijeta worker preparing charger wiring by hand at the bench" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover object-[40%_30%]" />
        </div>
        <div className="flex flex-col items-start justify-center px-5 py-12 sm:px-10 lg:px-16">
          <h2 className={`${h2} max-w-[12ch]`}>We build the chargers too</h2>
          <p className="mt-4 max-w-[32rem] text-[1.125rem] leading-relaxed text-white/90">
            Cabinets, control boards and wiring are put together by hand on the same floor.
          </p>
          <Link href="/chargers" className={`${gold} mt-7 w-full sm:w-fit`}>
            See the chargers
          </Link>
        </div>
      </section>

      <Band title="Come and see it" copy="Buyers and dealers are welcome at the plant. Call first and we'll fix a time." label="Plan a visit" href="/contact" />
    </main>
  );
}
