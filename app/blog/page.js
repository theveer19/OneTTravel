import Link from "next/link";
import Reveal from "@/components/Reveal";
import StructuredData from "@/components/StructuredData";
import { posts } from "@/data/blog";
import { site } from "@/data/site";

export const metadata = {
  title: "India Travel Guides — Golden Triangle, Taj Mahal & Rajasthan Tips",
  description:
    "Honest, up-to-date India travel guides: how many days for the Golden Triangle, tour costs, safety, the Taj Mahal at sunrise, scams to avoid and more.",
  alternates: { canonical: site.url + "/blog" },
};

export default function BlogIndex() {
  const list = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "One Trust Travel Guides",
    url: site.url + "/blog",
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${site.url}/blog/${p.slug}`,
      datePublished: p.date,
      dateModified: p.updated,
    })),
  };

  return (
    <>
      <StructuredData data={list} />
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="pointer-events-none absolute inset-0">
          <img src="/img/photos/jaisalmer-city-1600.webp" alt="" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/90 to-mist" />
        </div>
        <div className="container-x relative text-center">
          <span className="eyebrow justify-center">Travel guides</span>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-graphite md:text-6xl">
            Plan India with <span className="text-gradient-gold">confidence</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-slate">
            Straight answers to the questions every first-time visitor asks —
            written by people who guide these routes every week.
          </p>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <Link
                href={`/blog/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-paper shadow-soft transition-shadow duration-500 hover:shadow-card"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1100ms] group-hover:scale-110" />
                  <span className="shine-band" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-saffron-deep">
                    {p.readTime}
                  </span>
                  <h2 className="mt-2 font-display text-xl leading-snug text-graphite transition-colors group-hover:text-saffron-deep">
                    {p.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{p.excerpt}</p>
                  <span className="mt-4 text-sm font-semibold text-saffron-deep">Read guide →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
