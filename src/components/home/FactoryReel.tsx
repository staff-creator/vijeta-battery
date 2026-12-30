import Image from "next/image";
import { Clip } from "@/components/page/Clip";

type Item = { src?: string; poster: string; caption: string; focus: string; alt?: string };

/** Different footage from the hero, so nothing on the page plays twice. */
const items: Item[] = [
  { src: "/home/checking.mp4", poster: "/home/checking.jpg", caption: "Plates and separators going in", focus: "50% 50%" },
  {
    poster: "/our-work/machinery-sealmach.jpg",
    caption: "The press that seals the case",
    focus: "50% 45%",
    alt: "Battery sealing press on the Vijeta factory floor",
  },
  {
    poster: "/our-work/charger-bench.jpg",
    caption: "Charger wiring, done by hand",
    focus: "50% 40%",
    alt: "A Vijeta worker preparing charger wiring at the bench",
  },
  {
    poster: "/our-work/charger-power.jpg",
    caption: "Inside a finished charger",
    focus: "55% 50%",
    alt: "Transformer and wiring inside a Vijeta charger",
  },
  {
    poster: "/dispatch-packaging.jpg",
    caption: "Packed and ready to go",
    focus: "50% 50%",
    alt: "Stacked cartons ready for dispatch",
  },
];

const cardClass = "w-[78vw] max-w-[22rem] shrink-0 snap-center sm:w-[20rem] lg:w-[23rem] lg:max-w-none";

function PhotoCard({ item }: { item: Item }) {
  return (
    <li className={cardClass}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-ink/10">
        <Image
          src={item.poster}
          alt={item.alt ?? ""}
          fill
          sizes="(max-width: 640px) 110vw, 500px"
          className="object-cover"
          style={{ objectPosition: item.focus }}
        />
      </div>
      <p className="mt-3 text-[1.0625rem] font-semibold">{item.caption}</p>
    </li>
  );
}

function ClipCard({ clip }: { clip: Item & { src: string } }) {
  return (
    <li className={cardClass}>
      <Clip
        src={clip.src}
        poster={clip.poster}
        label={clip.caption}
        focus={clip.focus}
        sizes="(max-width: 640px) 140vw, 660px"
        className="relative aspect-[4/5] rounded-[12px]"
      />
      <p className="mt-3 text-[1.0625rem] font-semibold">{clip.caption}</p>
    </li>
  );
}

export function FactoryReel() {
  return (
    <ul
      data-lenis-prevent-touch
      aria-label="Clips and photos from the factory floor"
      tabIndex={0}
      className="factory-reel no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 sm:gap-5"
    >
      {items.map((item) =>
        item.src ? <ClipCard key={item.poster} clip={{ ...item, src: item.src }} /> : <PhotoCard key={item.poster} item={item} />,
      )}
    </ul>
  );
}
