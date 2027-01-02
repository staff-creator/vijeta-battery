import Image from "next/image";

/** One big factory photo, edge to edge, left clear. The line sits on its own block: under the photo on phones, on its corner on laptops. */
export function HandMade() {
  return (
    <section data-band className="relative overflow-hidden bg-fill text-white">
      <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-[min(80svh,44rem)]">
        <Image
          src="/factory-wide.jpg"
          alt="Three people building 2 V cells by hand in the Vijeta factory, with stacks of plates and finished cells around them"
          fill
          sizes="(max-width: 639px) 140vw, 100vw"
          className="object-cover object-[45%_40%]"
        />
      </div>
      <h2 className="px-5 py-7 text-[clamp(1.875rem,3.4vw,3rem)] leading-[1.02] sm:px-10 lg:absolute lg:bottom-0 lg:left-0 lg:max-w-[34rem] lg:rounded-tr-[20px] lg:bg-fill lg:py-9 lg:pl-[max(3.5rem,calc((100vw-1360px)/2+3.5rem))] lg:pr-12">
        Made by hand in our own factory in Indore
      </h2>
    </section>
  );
}
