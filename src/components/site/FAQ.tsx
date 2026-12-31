import { body, h2 } from "@/components/page/kit";
import { faqCategories, faqItems } from "@/lib/heritage";

/** Native disclosure: works without JavaScript and is searchable with find-in-page. */
export function FAQ() {
  return (
    <div className="bg-paper">
      <nav aria-label="Topics" className="border-b border-ink/15 bg-mist">
        <ul className="container-x flex flex-wrap gap-x-6 py-4 sm:gap-x-9">
          {faqCategories.map((topic) => (
            <li key={topic.id}>
              <a href={`#${topic.id}`} className="inline-flex min-h-11 items-center text-[1.0625rem] font-semibold text-royal underline underline-offset-4">
                {topic.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {faqCategories.map((topic) => (
        <section key={topic.id} id={topic.id} className="container-x border-b border-ink/15 py-12 last:border-0 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-16">
          <div>
            <h2 className={`${h2} max-w-[11ch]`}>{topic.label}</h2>
            <p className={`mt-3 ${body}`}>{topic.blurb}</p>
          </div>
          <div className="mt-6 lg:mt-0">
            {faqItems
              .filter((item) => item.category === topic.id)
              .map((item) => (
                <details key={item.id} className="group border-t border-ink/20 first:border-0">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-[1.1875rem] font-semibold leading-snug hover:text-royal [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0 fill-none stroke-royal stroke-2">
                      <path d="M1 8h14" />
                      <path d="M8 1v14" className="group-open:hidden" />
                    </svg>
                  </summary>
                  <p className={`max-w-[42rem] pb-6 pr-6 ${body}`}>{item.a}</p>
                </details>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
