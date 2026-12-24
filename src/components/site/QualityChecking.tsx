"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { useLazyVideo } from "@/components/site/use-lazy-video";
import { qualityChecks, qualityDetail, qualityIntro } from "@/lib/heritage";

export function QualityChecking() {
  const lazyVideo = useLazyVideo("/videos/quality-checking.mp4");

  return (
    <section
      id="quality"
      className="relative overflow-hidden border-t border-line bg-paper"
      style={{ scrollMarginTop: "5.5rem" }}
    >
      <div className="container-x pb-12 pt-10 sm:pb-14 sm:pt-12">
        <div className="mx-auto max-w-[64rem] text-center">
          <Reveal>
            <h2 className="text-[clamp(2.2rem,7.2vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-royal">
              <span className="heading-gloss">{qualityIntro.headline}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mx-auto mt-4 max-w-[42rem] text-balance text-[0.98rem] leading-[1.8] text-ink/60 sm:text-[1.04rem]">
              {qualityIntro.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-[45fr_55fr] md:gap-4 lg:gap-6">
          {/* Left: inspection content */}
          <Reveal className="min-w-0">
            <div className="flex h-full flex-col rounded-3xl border border-royal/12 bg-white p-6 lg:p-8">
              <p className="eyebrow text-royal">{qualityDetail.eyebrow}</p>
              <h3 className="mt-3 max-w-[20ch] font-grotesk text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink">
                {qualityDetail.title}
              </h3>
              <p className="mt-4 text-[0.95rem] leading-[1.8] text-ink/60">
                {qualityDetail.body}
              </p>

              <ul className="mt-6 grid gap-4 border-t border-royal/10 pt-6">
                {qualityChecks.map((item) => (
                  <li key={item.title} className="group/check flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 border border-royal/35 bg-royal transition-transform duration-300 group-hover/check:scale-125"
                    />
                    <div>
                      <p className="font-sans text-[0.82rem] font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[0.78rem] leading-snug text-ink/50">
                        {item.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <Link
                href={qualityDetail.link.href}
                className="link-arrow mt-auto hidden pt-8 text-[0.82rem] md:inline-flex"
              >
                {qualityDetail.link.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          {/* Right: factory media */}
          <Reveal delay={0.08} className="min-w-0">
            <div className="grid h-full grid-cols-1 overflow-hidden rounded-3xl bg-navy md:grid-cols-[45fr_55fr]">
              <figure className="group relative aspect-video overflow-hidden md:aspect-auto md:h-full">
                <video
                  ref={lazyVideo.ref}
                  className="absolute inset-0 h-full w-full object-cover object-[50%_32%] transition-transform duration-700 ease-out "
                  src={lazyVideo.src}
                  poster="/quality-checking-poster-v2.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Battery assembly and checking on the VIJETA factory floor at Vijeta Accumulators and New Technologies"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink/50"
                />
                <span className="absolute right-4 top-4 rounded-sm border border-white/30 bg-ink/35 px-2.5 py-1 font-sans text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-white/80 backdrop-blur">
                  Muted loop
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="max-w-[30ch] font-sans text-[0.72rem] leading-relaxed text-white/80">
                    {qualityDetail.videoNote}
                  </p>
                </figcaption>
              </figure>

              <figure className="group relative aspect-video overflow-hidden border-t border-white/10 md:aspect-auto md:h-full md:border-l md:border-t-0">
                <Image
                  src="/quality-checking-tall.jpg"
                  alt="Workers assembling lead-acid battery elements on the VIJETA factory floor."
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 40vw, 30vw"
                  className="object-cover object-[50%_25%] transition-transform duration-700 ease-out "
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink/50"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="max-w-[26ch] font-sans text-[0.72rem] leading-relaxed text-white/80">
                    {qualityDetail.imageNote}
                  </p>
                </figcaption>
              </figure>
            </div>
          </Reveal>

          {/* Mobile CTA, after the media per the stacked order */}
          <Reveal delay={0.1} className="md:hidden">
            <Link href={qualityDetail.link.href} className="link-arrow text-[0.82rem]">
              {qualityDetail.link.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
