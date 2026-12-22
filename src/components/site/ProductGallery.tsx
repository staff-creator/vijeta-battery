import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { industrialProducts } from "@/lib/industrialProducts";
import { getGroupHref, homePowerGroups } from "@/lib/homePower";

// Temporarily hidden from the products grid at the client's request.
// Detail pages stay live so existing links keep working.
const hiddenProductSlugs = new Set(["ndp-tubular", "plante-range"]);

type GalleryCard = {
  key: string;
  href: string;
  name: string;
  category: string;
  intro: string;
  image: string;
  hoverImage?: string;
  badge?: string;
  cover?: boolean;
};

export function ProductGallery() {
  const products = industrialProducts.filter((product) => !hiddenProductSlugs.has(product.slug));
  const featured = products.find((product) => product.featured);

  const homePowerCards: GalleryCard[] = homePowerGroups
    .filter((group) => group.slug === "home-inverters" || group.slug === "inverter-batteries")
    .map((group) => ({
      key: `home-${group.slug}`,
      href: getGroupHref(group),
      name: group.name,
      category: "Home power",
      intro: group.intro,
      image: group.image!,
      cover: true,
    }));

  const cards: GalleryCard[] = [
    ...homePowerCards,
    ...products.map((product) => ({
      key: product.slug,
      href: `/products/${product.slug}`,
      name: product.name,
      category: product.category,
      intro: product.intro,
      image: product.image,
      hoverImage: product.hoverImage,
      badge: product.badge,
    })),
  ];

  return (
    <section className="section-y bg-paper">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-royal">Customer trusted</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05]">
              Power you can <em className="accent-serif text-royal">count on.</em>
            </h2>
          </div>
          <Link href="#series" className="link-arrow">
            Explore the range
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        {featured && (
          <Reveal className="mt-8">
            <Link
              href={`/products/${featured.slug}`}
              className="group relative grid overflow-hidden border border-royal bg-royal text-white md:grid-cols-[1.25fr_0.75fr]"
            >
              <div className="relative z-10 p-6 sm:p-8">
                <span className="inline-flex items-center gap-1.5 bg-white px-2.5 py-1 eyebrow text-royal">
                  ★ {featured.badge}
                </span>
                <p className="mt-5 font-sans text-[0.78rem] font-medium uppercase tracking-[0.14em] text-white/60">
                  {featured.category}
                </p>
                <h3 className="mt-2 max-w-[24ch] text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.025em]">
                  {featured.name}
                </h3>
                <p className="mt-4 max-w-[52ch] text-[0.95rem] leading-relaxed text-white/75">
                  {featured.intro}
                </p>
                {featured.atAGlance && (
                  <div className="mt-6 grid grid-cols-2 gap-px bg-white/25 sm:grid-cols-4 [&>div]:border-0 [&>div]:bg-royal">
                    {featured.atAGlance.map((item) => (
                      <div key={item.label} className="border border-white/25 p-3">
                        <span className="block font-sans text-[0.68rem] uppercase tracking-[0.1em] text-white/55">{item.label}</span>
                        <span className="mt-1 block text-[0.88rem] font-semibold leading-snug">{item.value}</span>
                      </div>
                    ))}
                  </div>
                )}
                <span className="mt-7 inline-flex items-center gap-2 font-sans text-[0.85rem] font-semibold text-white">
                  Explore the SAN cell
                  <ArrowUpRight className="h-4 w-4 transition-transform " />
                </span>
              </div>
              <div className="relative min-h-[16rem] overflow-hidden bg-card md:min-h-full">
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="object-contain p-6 transition-opacity duration-500 group-hover:opacity-0"
                />
                {featured.hoverImage && (
                  <Image
                    src={featured.hoverImage}
                    alt={`${featured.name} — transparent SAN container detail`}
                    fill
                    sizes="(max-width: 768px) 90vw, 30vw"
                    className="object-contain p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                )}
              </div>
            </Link>
          </Reveal>
        )}

        <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((product, index) => (
            <Reveal key={product.key} delay={index * 0.06} y={18} className="h-full">
              <Link
                href={product.href}
                className="group relative flex h-full flex-col bg-white p-5 transition-colors hover:bg-card"
              >
                {product.badge && (
                  <span className="absolute left-3 top-3 z-10 bg-royal px-2.5 py-1 eyebrow text-white">
                    ★ {product.badge}
                  </span>
                )}
                <div
                  className={`relative flex h-[13rem] items-center justify-center overflow-hidden border border-line bg-white ${
                    product.cover ? "" : "p-4"
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1280px) 30vw, 20vw"
                    className={
                      product.cover
                        ? "object-cover object-[50%_62%] transition-transform duration-700 "
                        : product.hoverImage
                          ? "object-contain p-3 transition-opacity duration-500 group-hover:opacity-0"
                          : "industrial-card__image object-contain p-3"
                    }
                  />
                  {product.hoverImage && (
                    <Image
                      src={product.hoverImage}
                      alt={`${product.name} — transparent SAN container detail`}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1280px) 30vw, 20vw"
                      className="object-contain p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  )}
                </div>
                <span className="mt-5 eyebrow text-royal">
                  {product.category}
                </span>
                <h3 className="mt-2 text-[1.1rem] font-semibold leading-snug tracking-[-0.015em] text-ink">
                  {product.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-[0.84rem] leading-relaxed text-ink/55">
                  {product.intro}
                </p>
                <span className="industrial-card__footer mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="eyebrow text-ink/45">View details</span>
                  <ArrowUpRight className="industrial-card__arrow h-4 w-4 text-royal" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
