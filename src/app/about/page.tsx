import Image from "next/image";
import Link from "next/link";
import { Journey, type Chapter } from "@/components/about/Journey";
import styles from "@/components/about/Journey.module.css";
import { Band, PageHero, gold, h2, textLink } from "@/components/page/kit";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Our story",
  description:
    "How a small workshop making torches in 1988 became Vijeta, a battery factory in Indore that supplies NTPC, POWERGRID and state electricity boards.",
  path: "/about",
});

const copy = "mt-4 max-w-[36rem] text-[1.125rem] leading-relaxed text-ink/80 lg:text-[1.25rem]";
const frame = "relative mt-7 aspect-[4/3] overflow-hidden rounded-[16px]";
const caption = "mt-3 text-[1.0625rem] text-ink/75";

const chapters: Chapter[] = [
  {
    year: "1988",
    content: (
      <>
        <h2 className={h2}>It began with torches</h2>
        <p className={copy}>
          Before car batteries there was a small family workshop in Madhya Pradesh, making accumulators and torches by hand. Dealers could send back anything that failed.
        </p>
        <p className={copy}>So the family learned one rule early: it has to do what the label says.</p>
        <svg viewBox="0 0 320 200" role="img" aria-label="Drawing of an accumulator and a torch" className={`mt-7 ${styles.drawing}`}>
          <path d="M54 42V24h26v18M154 42V24h26v18M22 42h192v28H22zM32 70v100h74M204 70v32M62 98h22M150 98h22M124 80l-22 34h20l-8 28 26-36h-20z" />
          <path d="m118 164 78-32 26-24 24 58-34-2-80 30c-16 4-28-22-14-30zM148 163l22-9M266 104l14-14M274 128l22-6M272 150l22 6" />
        </svg>
      </>
    ),
  },
  {
    year: "2000",
    content: (
      <>
        <h2 className={h2}>Into batteries</h2>
        <p className={copy}>
          After twelve years, the workshop took on something much harder: lead-acid batteries, and the chargers to go with them. Both are still made here.
        </p>
        <div className={frame}>
          <Image src="/our-work/charger-bench.jpg" alt="A Vijeta worker preparing charger wiring by hand" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[40%_30%]" />
        </div>
        <p className={caption}>The charger bench today</p>
      </>
    ),
  },
  {
    year: "2005",
    content: (
      <>
        <h2 className={h2}>Learning to make it all</h2>
        <p className={copy}>
          Buying parts meant trusting someone else&rsquo;s work. So we started casting the lead and mixing the paste ourselves.
        </p>
        <div className={frame}>
          <Image src="/our-work/machinery-conveyor.jpg" alt="A production machine with its control panel inside the Vijeta factory" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[55%_50%]" />
        </div>
        <p className={caption}>One of the machines in our factory</p>
        <Link href="/technology#steps" className={`${textLink} mt-1 self-start`}>
          See how a battery is made
        </Link>
      </>
    ),
  },
  {
    year: "Today",
    content: (
      <>
        <h2 className={h2}>From torches to substations</h2>
        <p className={copy}>
          NTPC, POWERGRID and electricity boards in six states now buy from the same family. So does the person down the road whose car won&rsquo;t start.
        </p>
        <div className={frame}>
          <Image src="/owner-ajay-kumar-jain-office.jpg" alt="Ajay Kumar Jain at the desk in the Vijeta office" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[50%_78%]" />
        </div>
        <p className={caption}>Ajay Kumar Jain in the Indore office</p>
        <Link href="/our-work" className={`${textLink} mt-1 self-start`}>
          See who we supply
        </Link>
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        crumb="About"
        path="/about"
        title="Meet Ajay Kumar Jain"
        intro="He runs the Vijeta factory in Indore. This is how his family went from making torches to making batteries for power companies."
        image="/origin-indore-unit.jpg"
        alt="Ajay Kumar Jain standing outside the Vijeta factory gate in Indore"
        focus="4% 60%"
      >
        <a href="#story" className={gold}>
          Read the story
        </a>
      </PageHero>

      <section id="story" className="scroll-mt-[var(--nav-h)] bg-paper">
        <Journey chapters={chapters} />
      </section>

      <Band image="/home/factory.jpg" title="Come and meet us" copy="Call first and we'll fix a time to show you around the factory." label={`Call ${site.phonePrimaryLabel}`} href={`tel:${site.phonePrimary}`} />
    </main>
  );
}
