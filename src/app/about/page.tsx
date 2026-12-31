import Image from "next/image";
import Link from "next/link";
import { Journey, type Chapter } from "@/components/about/Journey";
import styles from "@/components/about/Journey.module.css";
import { Clip } from "@/components/page/Clip";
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
        <Image src="/timelinelogo/1988.png" alt="Drawing of an accumulator and a torch" width={480} height={320} className={`mt-7 ${styles.drawing}`} />
      </>
    ),
  },
  {
    year: "2000",
    content: (
      <>
        <h2 className={h2}>The big move</h2>
        <p className={copy}>
          After twelve years of torches, the workshop took on something much harder: lead-acid batteries, and the chargers to go with them. Both are still made here.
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
          Buying parts meant trusting someone else&rsquo;s work. So casting the lead and mixing the paste moved in-house, next to the people who build the cells.
        </p>
        <Clip src="/home/plates.mp4" poster="/home/plates.jpg" label="Plates being joined by hand" focus="60% 40%" sizes="(max-width: 1024px) 130vw, 50vw" className={frame} />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <Clip src="/our-work/assembly-v2.mp4" poster="/our-work/assembly-poster-v2.jpg" label="Cells being fitted" sizes="(max-width: 1024px) 60vw, 26vw" className="relative aspect-square rounded-[16px]" />
          <div className="relative aspect-square overflow-hidden rounded-[16px]">
            <Image src="/our-work/machinery-sealmach.jpg" alt="The press that seals the battery case" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover object-[50%_40%]" />
          </div>
        </div>
        <p className={caption}>Joining plates, fitting cells and the press that seals the case</p>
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
          <Image src="/quality-checking.jpg" alt="Workers fitting plates into cells at the Vijeta factory" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[50%_35%]" />
        </div>
        <p className={caption}>Cells being put together in Indore</p>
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
        focus="42% 60%"
      >
        <a href="#story" className={gold}>
          Read the story
        </a>
      </PageHero>

      <section id="story" className="scroll-mt-[var(--nav-h)] bg-paper">
        <Journey chapters={chapters} />
      </section>

      <Band title="Come and meet us" copy="Call first and we'll fix a time to show you around the factory." label={`Call ${site.phonePrimaryLabel}`} href={`tel:${site.phonePrimary}`} />
    </main>
  );
}
