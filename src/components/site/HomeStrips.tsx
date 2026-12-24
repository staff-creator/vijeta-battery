import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/Icons";
import { categories, stats } from "@/lib/site";
import { CategoryIcon } from "./CategoryIcon";

/** Sun-yellow band of the headline numbers, straight under the hero. */
export function StatsStrip() {
  return (
    <section aria-label="VIJETA in numbers" className="bg-sun text-navy">
      <div className="container-x">
        <dl className="grid grid-cols-2 divide-navy/15 py-6 sm:py-7 lg:grid-cols-4 lg:divide-x">
          {stats.map((item) => (
            <div key={item.label} className="flex flex-col items-start gap-1 px-1 py-3 lg:items-center lg:px-6 lg:py-1">
              <dd className="display text-[clamp(2.2rem,3.6vw,3.1rem)] leading-none">
                {item.value}
                {item.suffix}
              </dd>
              <dt className="eyebrow text-navy/75">{item.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** "One for every need": the six application categories as icon tiles. */
export function CategoryStrip() {
  return (
    <section aria-label="Applications" className="border-b border-line bg-white">
      <div className="container-x py-10 sm:py-12">
        <div className="flex items-end justify-between gap-6">
          <p className="eyebrow flex items-center gap-3 text-ink/60">
            <span aria-hidden="true" className="h-2 w-2 bg-royal" />
            Applications
          </p>
          <Link href="/products" className="link-arrow">
            Explore all batteries
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <li key={category.title} className="bg-white">
              <Link
                href="/products"
                className="group flex h-full flex-col items-center gap-4 px-4 py-7 text-center transition-colors hover:bg-royal"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mist text-royal transition-colors group-hover:bg-white/15 group-hover:text-sun">
                  <CategoryIcon name={category.icon} className="h-9 w-9" />
                </span>
                <span className="font-grotesk text-[0.95rem] font-semibold leading-tight text-ink transition-colors group-hover:text-white">
                  {category.title}
                </span>
                <span className="eyebrow text-royal/70 transition-colors group-hover:text-white/70">
                  {category.tag}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
