import Image from "next/image";
import { Clip } from "@/components/page/Clip";
import { Band, PageHero, Points, Steps, body, gold, h2, h3, textLink } from "@/components/page/kit";
import { clientGroups, documentKit, milestones, origin, ownerNote, plantSteps, tenderSteps } from "@/lib/heritage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About the factory",
  description:
    "VIJETA Batteries began in 1988 with accumulators and torches. Nearly four decades later the same family makes lead-acid batteries at Vijeta Accumulators and New Technologies — and every unit still leaves load-tested.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        crumb="About"
        path="/about"
        title="One family, one plant, since 1988"
        intro="We started with torches and accumulators. Today we make batteries for cars, tractors, homes and power companies, and we still test every one."
        image="/quality-checking.jpg"
        alt="Workers fitting plates into battery cells at the Vijeta factory"
        focus="50% 35%"
      >
        <a href="#story" className={gold}>
          Read our story
        </a>
        <a href={`tel:${site.phonePrimary}`} className={`${textLink} justify-center`}>
          Call the factory
        </a>
      </PageHero>

      <section id="story" className="section-y bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
          <div>
            <h2 className={`${h2} max-w-[15ch]`}>It started with a return counter</h2>
            {origin.paragraphs.map((paragraph) => (
              <p key={paragraph} className={`mt-5 max-w-[38rem] ${body}`}>
                {paragraph}
              </p>
            ))}
          </div>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-ink/10">
              <Image src="/owner-ajay-kumar-jain-office.jpg" alt="Ajay Kumar Jain at his desk in the Vijeta office" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-[50%_65%]" />
            </div>
            <figcaption className="mt-4">
              <blockquote className="font-display text-[1.625rem] font-bold leading-[1.1] sm:text-[2rem]">&ldquo;{ownerNote.quote}&rdquo;</blockquote>
              <p className={`mt-2 ${body}`}>The family behind Vijeta. In the photo: {ownerNote.owner.name}, second generation.</p>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="timeline" className="section-y overflow-hidden bg-royal text-white">
        <div className="container-x">
          <h2 className={`${h2} max-w-[14ch]`}>From a workshop to a battery plant</h2>
        </div>
        <ol data-lenis-prevent-touch tabIndex={0} aria-label="Vijeta year by year" className="factory-reel no-scrollbar mt-8 flex snap-x gap-7 overflow-x-auto pb-2 lg:mt-12 lg:gap-12">
          {milestones.map((item) => (
            <li key={item.year} className="w-[68vw] max-w-[17rem] shrink-0 snap-center border-t-4 border-sun pt-4">
              <p className="font-display text-[4rem] font-bold leading-[0.9]">{item.year}</p>
              <h3 className={`mt-3 ${h3}`}>{item.title}</h3>
              <p className="mt-2 text-[1.0625rem] leading-relaxed text-white/90">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="plant" className="bg-white">
        <Clip
          src="/our-work/production-v2.mp4"
          poster="/our-work/production-poster-v2.jpg"
          label="Cells being put together at the Vijeta plant"
          className="relative aspect-[4/3] sm:aspect-[21/9]"
        />
        <div className="container-x section-y">
          <h2 className={`${h2} max-w-[16ch]`}>Eight steps, all under our roof</h2>
          <Steps items={plantSteps} columns="lg:grid-cols-4" />
        </div>
      </section>

      <section id="government" className="section-y bg-mist">
        <div className="container-x">
          <h2 className={`${h2} max-w-[16ch]`}>Who we&rsquo;ve supplied</h2>
          <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-3 lg:gap-14">
            {clientGroups.map((group) => (
              <div key={group.label}>
                <h3 className={h3}>{group.label}</h3>
                <p className={`mt-3 ${body}`}>{group.names.map((name) => name.replace(/ Ltd\.$/, "")).join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <h2 className={h2}>How a tender works with us</h2>
          <Steps items={tenderSteps} />
          <h3 className={`mt-14 ${h3}`}>Papers we can send</h3>
          <Points items={documentKit.map((item) => item.label)} />
        </div>
      </section>

      <Band title="Have a tender or bulk order?" copy="Share the number, the line items and the delivery location. We'll tell you what we can meet." label="Send a tender" href="/contact" />
    </main>
  );
}
