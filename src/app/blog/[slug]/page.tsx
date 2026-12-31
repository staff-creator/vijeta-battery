import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Band, PageHero, h2, h3 } from "@/components/page/kit";
import { articles } from "@/lib/company";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${slug}` },
  };
}

const photos: Record<string, { src: string; focus: string }> = {
  Maintenance: { src: "/inverter-battery.jpg", focus: "50% 60%" },
  Technology: { src: "/home/plates.jpg", focus: "60% 40%" },
};

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const more = articles.filter((item) => item.slug !== slug);
  const photo = photos[article.tag] ?? { src: "/home/factory.jpg", focus: "60% 50%" };

  return (
    <main id="main">
      <PageHero crumb={article.title} path={`/blog/${slug}`} title={article.title} intro={article.excerpt} image={photo.src} focus={photo.focus} />
      <article className="section-y bg-paper">
        <div className="container-x">
          <div className="max-w-[42rem] space-y-6 text-[1.1875rem] leading-relaxed text-ink/85">
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
      <section className="section-y bg-mist">
        <div className="container-x">
          <h2 className={h2}>Read next</h2>
          <ul className="mt-6">
            {more.map((item) => (
              <li key={item.slug} className="border-t border-ink/20 first:border-0">
                <Link href={`/blog/${item.slug}`} className={`block py-5 hover:text-royal ${h3}`}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Band image="/home/factory.jpg" title="Need a battery?" copy="Tell us the vehicle and we'll confirm the right one." label="Ask on WhatsApp" href={site.whatsapp} />
    </main>
  );
}
