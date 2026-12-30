import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

type Props = {
  eyebrow: string;
  index: string;
  title: ReactNode;
  intro: string;
  crumb: string;
  path: string;
  meta?: { label: string; value: string }[];
  image?: string;
  /** `cover` fills a panoramic banner on narrow screens; default stays `contain`. */
  imageFit?: "contain" | "cover";
  /** Tighter vertical rhythm + a stronger scrim for copy-heavy banners. */
  compact?: boolean;
};

export function PageHeader({ eyebrow, index, title, intro, crumb, path, meta = [], image, imageFit = "contain", compact = false }: Props) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: crumb, item: `${site.url}${path}` },
    ],
  };

  return (
    <section className="relative border-b border-line bg-white pt-[var(--nav-h)]">
      <div className={`container-x ${compact ? "pb-10 pt-8" : "pb-12 pt-10 lg:pb-16 lg:pt-12"}`}>
        <nav
          aria-label="Breadcrumb"
          className="eyebrow flex items-center gap-2 text-ink/45"
        >
          <Link href="/" className="transition-colors hover:text-royal">
            Home
          </Link>
          <span aria-hidden="true" className="text-ink/25">
            /
          </span>
          <span className="text-ink/75">{crumb}</span>
        </nav>

        <div className="mt-8 grid gap-10 border-t border-navy pt-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-2 w-2 bg-royal" />
              <span className="eyebrow text-ink/40">{index}</span>
              <span className="eyebrow text-ink/65">{eyebrow}</span>
            </div>
            <h1 className="mt-6 max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)] leading-[1] text-ink [&_.text-white]:!text-royal [&_em]:text-royal">
              {title}
            </h1>
          </div>

          <div className="flex flex-col justify-end gap-8 lg:col-span-5">
            <p className="prose-lede max-w-[34rem]">{intro}</p>
            {meta.length > 0 && (
              <dl className="grid grid-cols-2 gap-px border border-line bg-line">
                {meta.map((item) => (
                  <div key={item.label} className="flex flex-col-reverse gap-1.5 bg-white p-4">
                    <dt className="eyebrow text-ink/45">{item.label}</dt>
                    <dd className="font-grotesk text-[1.25rem] font-semibold leading-tight text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>

      {image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-t border-line bg-navy sm:aspect-[1440/420]">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className={`page-banner-img ${imageFit === "cover" ? "object-cover" : "object-cover"} object-center`}
          />
        </div>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </section>
  );
}
