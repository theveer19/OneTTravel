import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import FaqList from "@/components/FaqList";
import PackageCard from "@/components/PackageCard";
import StructuredData from "@/components/StructuredData";
import PageHeader from "@/components/PageHeader";
import { posts, getPost } from "@/data/blog";
import { getPackage } from "@/data/packages";
import { site, whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPost(params.slug);
  if (!post) return { title: "Guide not found" };
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription,
    keywords: post.keywords || [post.keyword],
    alternates: { canonical: `${site.url}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      images: [{ url: post.cover }],
      publishedTime: post.date,
      modifiedTime: post.updated,
    },
  };
}

export default function BlogPost({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = (post.relatedTours || []).map(getPackage).filter(Boolean);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: site.url + post.cover,
    datePublished: post.date,
    dateModified: post.updated,
    author: { "@type": "Person", name: "Brajesh Gurjar" },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: site.url + "/img/logo.png" },
    },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Guides", item: site.url + "/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}/blog/${post.slug}` },
    ],
  };

  const faqLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <>
      <StructuredData data={articleLd} />
      <StructuredData data={breadcrumbLd} />
      {faqLd && <StructuredData data={faqLd} />}

      <PageHeader
        image={post.cover}
        alt={post.title}
        crumbs={[["Home", "/"], ["Guides", "/blog"]]}
        title={post.title}
        meta={
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>By Brajesh Gurjar</span>
            <span aria-hidden className="text-cream/40">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden className="text-cream/40">·</span>
            <span>
              Updated {new Date(post.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </span>
          </div>
        }
      />

      {/* Body */}
      <article className="container-x py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-12 font-display text-2xl leading-[36px] text-graphite">
            {post.excerpt}
          </p>

          {post.body.map((section, i) => (
            <section key={i} className="mb-10">
              <h2 className="font-display text-2xl leading-8 text-graphite md:text-3xl md:leading-10">{section.h2}</h2>
              {section.paras?.map((p, j) => (
                <p key={j} className="mt-4 leading-relaxed text-slate">{p}</p>
              ))}
              {section.list && (
                <ul className="mt-4 space-y-2">
                  {section.list.map((li, k) => (
                    <li key={k} className="flex items-start gap-3 text-slate">
                      <span aria-hidden className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-graphite/40" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}

              {/* Inline CTA after the first section */}
              {i === 0 && (
                <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-graphite/[0.08] bg-paper p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-xl leading-7 text-graphite">Want this planned for you?</p>
                    <p className="mt-1 text-sm leading-5 text-slate">Tell us your dates. Itinerary within 24 hours on WhatsApp.</p>
                  </div>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold shrink-0">
                    Plan on WhatsApp
                  </a>
                </div>
              )}
            </section>
          ))}

          {/* FAQ */}
          {post.faqs?.length > 0 && (
            <div className="mt-16">
              <FaqList items={post.faqs} />
            </div>
          )}

          {/* Author bio — builds E-E-A-T (experience & trust) */}
          <aside className="mt-16 flex flex-col gap-5 rounded-2xl border border-graphite/[0.08] bg-fog p-6 sm:flex-row sm:items-start sm:gap-6">
            <img
              src="/img/founder.webp"
              alt="Brajesh Gurjar, founder of One Trust Travel"
              className="h-16 w-16 shrink-0 rounded-full object-cover"
            />
            <div>
              <p className="font-display text-lg leading-6 text-graphite">Brajesh Gurjar</p>
              <p className="mt-0.5 text-sm text-muted">
                Founder, One Trust Travel · {site.address.city}, {site.address.state}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                Brajesh runs One Trust Travel, an owner-operated India tour company based in {site.address.city}. He and his small team plan private, guided trips across North India by hand — the same routes, drivers and guides these guides are written from. Planning your own trip? Message the team directly.
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-medium text-saffron-deep transition-colors duration-150 hover:underline"
              >
                Ask Brajesh on WhatsApp →
              </a>
            </div>
          </aside>
        </div>
      </article>

      {/* Related tours */}
      {related.length > 0 && (
        <section className="border-t border-graphite/[0.06] bg-fog py-24">
          <div className="container-x">
            <Reveal>
              <h2 className="font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite">Tours mentioned in this guide</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <PackageCard key={p.id} pkg={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* More guides */}
      <section className="py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl leading-8 text-graphite">More guides</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {posts
              .filter((p) => p.slug !== post.slug)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="inline-flex h-9 items-center rounded-lg border border-graphite/10 bg-paper px-3 text-sm text-graphite transition-colors duration-150 hover:border-graphite/20 hover:bg-fog focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-deep"
                >
                  {p.title}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
