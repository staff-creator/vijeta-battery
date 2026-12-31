import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { whatsappLink } from "@/components/home/whatsapp";
import { Clip } from "@/components/page/Clip";
import { site } from "@/lib/site";

export const h2 = "text-[clamp(2.375rem,5vw,4.25rem)] leading-[0.98]";
export const h3 = "font-display text-[1.5rem] font-bold leading-[1.05] sm:text-[1.875rem]";
export const body = "text-[1.0625rem] leading-relaxed text-ink/75";
export const textLink = "inline-flex min-h-11 items-center font-semibold underline underline-offset-4";
export const button =
  "flex min-h-14 items-center justify-center rounded-[8px] px-7 text-center text-[1.125rem] font-semibold sweep";
export const gold = `${button} bg-sun text-night`;
export const blue = `${button} bg-sun text-night`;

type HeroProps = {
  title: string;
  intro: string;
  crumb: string;
  path: string;
  parent?: { label: string; href: string };
  image?: string;
  alt?: string;
  focus?: string;
  clip?: string;
  /** Shown in place of a photo. */
  aside?: ReactNode;
  children?: ReactNode;
};

/** Photo first on phones, solid blue panel beside it on wider screens. */
export function PageHero({ title, intro, crumb, path, parent, image, alt = "", focus = "50% 50%", clip, aside, children }: HeroProps) {
  const trail = [{ label: "Home", href: "/" }, ...(parent ? [parent] : []), { label: crumb, href: path }];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${site.url}${item.href}`,
    })),
  };
  const media = "relative h-[clamp(13rem,36svh,22rem)] lg:order-2 lg:h-auto";

  return (
    <section className="bg-hero pt-[var(--nav-h)] text-ink lg:grid lg:min-h-[min(88svh,46rem)] lg:grid-cols-2">
      {clip && image ? (
        <Clip src={clip} poster={image} label={alt} focus={focus} priority sizes="(max-width: 1024px) 130vw, 80vw" className={media} />
      ) : image ? (
        <div className={`${media} hero-push overflow-hidden`}>
          <Image
            src={image}
            alt={alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </div>
      ) : (
        aside && <div className="grid items-center bg-mist px-5 py-7 text-ink sm:px-10 lg:order-2 lg:px-14">{aside}</div>
      )}
      <div className="hero-words flex flex-col justify-end px-5 pb-9 pt-7 sm:px-10 lg:py-14 lg:pl-[max(3.5rem,calc((100vw-1360px)/2+3.5rem))] lg:pr-14">
        {parent && (
          <Link href={parent.href} className={`${textLink} mb-2 self-start text-ink/90`}>
            {parent.label}
          </Link>
        )}
        <h1 className="max-w-[13ch] text-[clamp(2.75rem,5.6vw,5rem)] leading-[0.94]">{title}</h1>
        <p className="mt-4 max-w-[34rem] text-[1.125rem] leading-snug text-ink/90 lg:text-[1.25rem]">{intro}</p>
        {children && <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">{children}</div>}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </section>
  );
}

type BandProps = { title: string; copy: string; label: string; href: string; image: string; focus?: string };

/** The way out of a page: one of our own photos edge to edge, with the invitation over it. */
export function Band({ title, copy, label, href, image, focus = "50% 50%" }: BandProps) {
  const external = href.startsWith("http");
  const action = `${button} mt-7 w-full bg-sun text-night sm:w-fit`;
  return (
    <section data-band data-theme="dark" className="relative grid min-h-[20rem] items-end overflow-hidden bg-foot sm:min-h-[26rem] lg:min-h-[32rem]">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: focus }} />
      <div aria-hidden="true" className="absolute inset-0 bg-band/75" />
      <div className="container-x relative py-12 lg:py-16">
        <div>
          <h2 className={h2}>{title}</h2>
          <p className="mt-3 max-w-[36rem] text-[1.125rem] leading-snug">{copy}</p>
        </div>
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={action}>
            {label}
          </a>
        ) : (
          <Link href={href} className={action}>
            {label}
          </Link>
        )}
      </div>
    </section>
  );
}

const series = [
  { name: "Gold", months: 36, metal: "metal-gold", copy: "For heavier loads and longer days: cars, SUVs and commercial vehicles." },
  { name: "Silver", months: 24, metal: "metal-silver", copy: "For everyday driving, at a lower price." },
];

/** Two battery-shaped plates, always the same size. `bare` drops the copy underneath. */
export function SeriesPlates({ bare = false }: { bare?: boolean }) {
  return (
    <div className={`grid grid-cols-2 gap-3 sm:gap-6 ${bare ? "" : "lg:gap-8"}`}>
      {series.map((item) => (
        <article key={item.name} className="flex flex-col">
          <div className="relative pt-3 sm:pt-5">
            <span aria-hidden="true" className={`${item.metal} absolute left-[14%] top-0 h-5 w-[18%] rounded-t-[5px] sm:h-8 sm:rounded-t-[8px]`} />
            <span aria-hidden="true" className={`${item.metal} absolute right-[14%] top-0 h-5 w-[18%] rounded-t-[5px] sm:h-8 sm:rounded-t-[8px]`} />
            <div
              className={`${item.metal} relative flex aspect-[4/5] flex-col justify-between rounded-[12px] p-4 text-[#081a44] sm:rounded-[18px] sm:p-7 ${bare ? "" : "sm:aspect-[16/10] lg:p-9"}`}
            >
              <h3 className="font-display text-[1.75rem] font-bold leading-none sm:text-[2.5rem]">{item.name}</h3>
              <p className="font-display font-bold leading-none">
                <span className={`block text-[5.25rem] leading-[0.8] tracking-[-0.02em] ${bare ? "sm:text-[clamp(6rem,9vw,8.5rem)]" : "sm:text-[clamp(7rem,13vw,11.5rem)]"}`}>
                  {item.months}
                </span>
                <span className="mt-3 block text-[1.125rem] sm:mt-4 sm:text-[1.5rem]">months warranty</span>
              </p>
            </div>
          </div>
          {!bare && (
            <>
              <p className="mt-4 max-w-[30rem] text-[1.0625rem] leading-snug text-ink/75 sm:leading-relaxed">{item.copy}</p>
              <a
                href={whatsappLink(`Hi Vijeta Batteries, I'd like to know more about the ${item.name} series.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textLink} mt-auto self-start pt-1 text-royal`}
              >
                Ask about {item.name}
              </a>
            </>
          )}
        </article>
      ))}
    </div>
  );
}

/** Real sequences only: the number says what comes next. */
export function Steps({ items, columns = "lg:grid-cols-3" }: { items: readonly { title: string; copy: string }[]; columns?: string }) {
  return (
    <ol className={`mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:mt-12 lg:gap-y-12 ${columns}`}>
      {items.map((item, index) => (
        <li key={item.title} className="grid grid-cols-[3rem_1fr] gap-x-3">
          <span aria-hidden="true" className="font-display text-[2.75rem] font-bold leading-[0.85] text-royal">
            {index + 1}
          </span>
          <div>
            <h3 className={h3}>{item.title}</h3>
            <p className={`mt-2 ${body}`}>{item.copy}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Points({ items, columns = "sm:grid-cols-2" }: { items: readonly string[]; columns?: string }) {
  return (
    <ul className={`mt-6 grid gap-x-12 ${columns}`}>
      {items.map((item) => (
        <li key={item} className="border-t border-ink/15 py-3.5 text-[1.0625rem] leading-snug">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Label and value pairs, large enough to read at arm's length. */
export function Facts({ items }: { items: readonly { label: string; value: string }[] }) {
  return (
    <dl className="w-full">
      {items.map((item) => (
        <div key={item.label} className="border-t border-ink/20 py-4 first:border-0">
          <dt className="text-[1.0625rem] text-ink/75">{item.label}</dt>
          <dd className="font-display text-[clamp(1.625rem,3vw,2.5rem)] font-bold leading-[1.05]">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A product photo with a transparent background, so it sits on any tint. */
export function Cutout({ src, alt, sizes, className = "", priority = false }: { src: string; alt: string; sizes: string; className?: string; priority?: boolean }) {
  return (
    <span className={`relative block w-full ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-contain" />
    </span>
  );
}

/** Height of a cut-out photo beside a page title. */
export const heroShot = "h-[30svh] lg:h-[min(62svh,34rem)]";

/** A table on laptops. On phones each row stacks, so nothing hides off the side. */
export function SpecTable({ headers, rows, caption }: { headers: readonly string[]; rows: readonly (readonly string[])[]; caption: string }) {
  const columns = { gridTemplateColumns: `repeat(${headers.length - 1}, minmax(0, 1fr))` };
  return (
    <>
      <div role="group" aria-label={caption} className="mt-8 overflow-hidden rounded-[12px] border border-ink/15 bg-paper sm:hidden">
        <p style={columns} className="grid gap-3 bg-fill px-4 py-3 text-[1.0625rem] font-semibold leading-tight text-white">
          {headers.slice(1).map((header) => (
            <span key={header}>{header}</span>
          ))}
        </p>
        <dl>
          {rows.map((row, rowIndex) => (
            <div key={`${row[0]}-${rowIndex}`} style={columns} className={`grid gap-x-3 px-4 py-3 ${rowIndex % 2 ? "bg-mist" : ""}`}>
              <dt className="col-span-full text-[1rem] text-ink/75">{row[0]}</dt>
              {row.slice(1).map((cell, index) => (
                <dd key={index} className="text-[1.0625rem] font-semibold leading-snug">
                  {cell}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
      <TableOnly headers={headers} rows={rows} caption={caption} />
    </>
  );
}

function TableOnly({ headers, rows, caption }: { headers: readonly string[]; rows: readonly (readonly string[])[]; caption: string }) {
  return (
    <div data-lenis-prevent-touch tabIndex={0} role="region" aria-label={caption} className="mt-8 hidden overflow-x-auto rounded-[12px] border border-ink/15 bg-paper sm:block">
      <table className="w-full border-collapse text-left text-[1rem]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-fill text-white">
            {headers.map((header, index) => (
              <th
                key={header}
                scope="col"
                className={`px-4 py-3.5 align-bottom font-semibold leading-tight ${index === 0 ? "sticky left-0 z-10 min-w-[8.5rem] bg-fill" : headers.length > 3 ? "min-w-[9rem]" : ""}`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => {
            const tone = rowIndex % 2 ? "bg-mist" : "bg-paper";
            return (
              <tr key={`${row[0]}-${rowIndex}`} className={tone}>
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th key={index} scope="row" className={`sticky left-0 z-10 px-4 py-3.5 font-semibold ${tone}`}>
                      {cell}
                    </th>
                  ) : (
                    <td key={index} className="px-4 py-3.5">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
