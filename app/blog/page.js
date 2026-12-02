import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import StoryCard from "@/components/StoryCard";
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
      <PageHeader
        image="/img/photos/jaisalmer-city-1600.webp"
        alt="Jaisalmer's golden sandstone old city"
        title="India travel guides"
        intro="Straight answers to the questions every first-time visitor asks, written by people who guide these routes every week."
      />

      <section className="py-16 md:py-24">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.05}>
              <StoryCard
                href={`/blog/${p.slug}`}
                image={p.cover}
                title={p.title}
                meta="Guide"
                aside={p.readTime}
                text={p.excerpt}
                cta="Read guide"
              />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
