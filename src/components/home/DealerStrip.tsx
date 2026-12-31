import Image from "next/image";
import { button, h2 } from "@/components/page/kit";
import Link from "next/link";

export function DealerStrip() {
  return (
    <section data-band className="bg-fill lg:grid lg:grid-cols-2">
      <div className="relative aspect-[16/9] lg:order-2 lg:aspect-auto lg:min-h-[27rem]">
        <Image src="/dispatch-packaging.jpg" alt="Packed Vijeta cartons stacked and ready to leave the factory" fill loading="eager" sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:py-16 lg:pl-[max(3.5rem,calc((100vw-1360px)/2+3.5rem))] lg:pr-14">
        <h2 className={`${h2} max-w-[17ch]`}>Sell products by Vijeta in your city</h2>
        <p className="mt-4 max-w-[30rem] text-[1.125rem] leading-snug text-white/90 lg:text-[1.3125rem]">
          Run a workshop, garage or parts shop? Deal directly with the factory for stock and warranty claims.
        </p>
        <Link href="/dealership" className={`${button} mt-7 bg-sun text-night sm:self-start`}>
          Become a dealer
        </Link>
      </div>
    </section>
  );
}
