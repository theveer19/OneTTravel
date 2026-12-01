import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import FaqList from "@/components/FaqList";
import PackageCard from "@/components/PackageCard";
import StructuredData from "@/components/StructuredData";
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

  return (
    <>
      <StructuredData data={articleLd} />
      <StructuredData data={breadcrumbLd} />

      {/* Header */}
      <section className="relative overflow-hidden pt-36 pb-10">
        <div className="pointer-events-none absolute inset-0">
          <img src={post.cover} alt="" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-mist via-mist/90 to-mist" />
        </div>
        <div className="container-x relative max-w-3xl">
          <nav className="mb-5 flex items-center gap-2 text-sm text-slate">
            <Link href="/" className="hover:text-saffron-deep">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-saffron-deep">Guides</Link>
          </nav>
          <h1 className="font-display text-4xl font-semibold leading-tight text-graphite md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate">
            <span>By Brajesh Gurjar</span>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>Updated {new Date(post.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
          </div>
        </div>
      </section>

      {/* Cover */}
      <div className="container-x">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl shadow-card">
          <img src={post.cover} alt={post.title} className="aspect-[16/9] w-full object-cover" />
        </div>
      </div>

      {/* Body */}
      <article className="container-x py-14">
        <div className="mx-auto max-w-3xl">
          <p className="mb-10 border-l-4 border-saffron pl-5 text-lg leading-relaxed text-graphite/90">
            {post.excerpt}
          </p>

          {post.body.map((section, i) => (
            <section key={i} className="mb-9">
              <h2 className="font-display text-2xl text-graphite md:text-3xl">{section.h2}</h2>
              {section.paras?.map((p, j) => (
                <p key={j} className="mt-4 leading-relaxed text-slate">{p}</p>
              ))}
              {section.list && (
                <ul className="mt-4 space-y-2">
                  {section.list.map((li, k) => (
                    <li key={k} className="flex items-start gap-3 text-slate">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}

              {/* Inline CTA after the first section */}
              {i === 0 && (
                <div className="mt-8 rounded-3xl border border-saffron/20 bg-saffron/5 p-6 text-center">
                  <p className="font-display text-xl text-graphite">Want this planned for you?</p>
                  <p className="mt-1 text-sm text-slate">Tell us your dates — itinerary within 24 hours on WhatsApp.</p>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-gold mt-4">
                    Plan on WhatsApp
                  </a>
                </div>
              )}
            </section>
          ))}

          {/* FAQ */}
          {post.faqs?.length > 0 && (
            <div className="mt-14">
              <FaqList items={post.faqs} />
            </div>
          )}
        </div>
      </article>

      {/* Related tours */}
      {related.length > 0 && (
        <section className="border-t border-black/5 bg-fog py-16">
          <div className="container-x">
            <Reveal>
              <h2 className="font-display text-3xl text-graphite">Tours mentioned in this guide</h2>
            </Reveal>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
          <h2 className="font-display text-2xl text-graphite">More guides</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {posts
              .filter((p) => p.slug !== post.slug)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-graphite transition hover:border-saffron hover:text-saffron-deep"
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
