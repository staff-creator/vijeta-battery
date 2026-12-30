import Image from "next/image";
import Link from "next/link";
import { CellBank } from "@/components/home/CellBank";
import terminals from "../../../public/home/range/san-100-terminals.webp";

const buyers = [
  { name: "NTPC", file: "ntpc", width: 480, height: 251, size: "h-12 sm:h-[4.75rem]" },
  { name: "POWERGRID", file: "powergrid", width: 480, height: 143, size: "h-7 sm:h-12" },
  { name: "MP Poorv Kshetra Vidyut Vitaran", file: "mpez", width: 337, height: 337, size: "h-16 sm:h-[5.5rem]" },
  { name: "Tata Power", file: "tata-power", width: 480, height: 290, size: "h-14 sm:h-20" },
  { name: "Torrent Power", file: "torrent-power", width: 480, height: 148, size: "h-7 sm:h-[3.25rem]" },
  { name: "Adani", file: "adani", width: 480, height: 164, size: "h-8 sm:h-[3.25rem]" },
  { name: "Reliance Power", file: "reliance-power", width: 480, height: 147, size: "h-7 sm:h-[3.125rem]" },
  { name: "Airtel", file: "airtel", width: 480, height: 484, size: "h-14 sm:h-20" },
  { name: "BSNL", file: "bsnl", width: 480, height: 171, size: "h-8 sm:h-14" },
];

const bidPapers = ["Test reports", "Warranty terms", "GST and PAN", "Past supply records"];

export function PowerBuyers() {
  return (
    <div className="container-x grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-5">
      <div className="col-span-2 mb-3 lg:col-span-5 lg:mb-0 lg:self-center lg:pr-8">
        <h2 className="text-[clamp(2.375rem,5vw,4.25rem)] leading-[0.98]">Power companies buy from us too</h2>
        <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/90 lg:text-[1.25rem]">
          Our SAN cells back up substations, plants and telecom sites. These are some of the companies we have supplied.
        </p>
      </div>
      <ul data-own-motion="" aria-label="Companies we have supplied" className="col-span-2 grid grid-cols-3 overflow-hidden rounded-[12px] bg-white py-2 lg:col-span-7">
        {buyers.map((buyer) => (
          <li key={buyer.name} className="grid h-[5.75rem] place-items-center px-2 sm:h-[8.5rem]">
            <Image src={`/clients/${buyer.file}.png`} alt={buyer.name} width={buyer.width} height={buyer.height} sizes="200px" className={`w-auto max-w-full object-contain ${buyer.size}`} />
          </li>
        ))}
      </ul>

      <div className="col-span-2 lg:col-span-12">
        <CellBank />
      </div>

      <figure data-tiles="" className="relative min-h-[17rem] overflow-hidden rounded-[12px] sm:min-h-[24rem] lg:col-span-3 lg:min-h-[27rem]">
        <Image src="/products/san-200-hover.jpg" alt="Vijeta SAN 200 cell, its plates visible through the clear container" fill sizes="(max-width: 1023px) 50vw, 360px" className="object-cover object-[50%_60%]" />
        <figcaption className="absolute bottom-3 left-3 rounded-[8px] bg-white px-3 py-2 text-[1rem] font-semibold leading-tight text-ink">SAN 200, 200 Ah</figcaption>
      </figure>
      <figure className="flex flex-col justify-between gap-5 rounded-[12px] bg-sun p-4 text-ink lg:col-span-4 lg:p-7">
        <figcaption className="font-display text-[1.25rem] font-bold leading-[1.1] sm:text-[1.5rem]">Red for positive, blue for negative, in threaded brass</figcaption>
        <Image src={terminals} alt="Top of the SAN 100 cell with its two terminals and the vent plug between them" sizes="260px" className="mx-auto h-auto w-full sm:w-[78%]" />
      </figure>
      <div className="col-span-2 flex flex-col rounded-[12px] bg-royal p-6 lg:col-span-5 lg:p-9">
        <h3 className="font-display text-[2rem] font-bold leading-none lg:text-[2.5rem]">Got a tender?</h3>
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-white/90">
          Send us the number or the specification. We&rsquo;ll tell you which clauses we can meet before you evaluate, and put these in with the bid:
        </p>
        <ul data-own-motion="" className="mb-6 mt-4 grid grid-cols-2 gap-x-5 text-[1.0625rem] font-semibold leading-snug">
          {bidPapers.map((paper) => (
            <li key={paper} className="border-t border-white/30 py-2.5">
              {paper}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-7">
          <Link href="/contact" className="flex min-h-14 items-center justify-center rounded-[8px] bg-white px-6 text-[1.125rem] font-semibold text-ink sweep">
            Send a tender
          </Link>
          <Link href="/products/tbs-san-cell" className="inline-flex min-h-11 items-center justify-center font-semibold underline underline-offset-4">
            See the SAN cells
          </Link>
        </div>
      </div>
    </div>
  );
}
