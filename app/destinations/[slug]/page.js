import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import FaqList from "@/components/FaqList";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import StructuredData from "@/components/StructuredData";
import { destinations, getDestination } from "@/data/destinations";
import { packages } from "@/data/packages";
import { posts } from "@/data/blog";
import { site, whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }) {
  const d = getDestination(params.slug);
  if (!d) return { title: "Destination not found" };
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    keywords: d.keywords,
    alternates: { canonical: `${site.url}/destinations/${d.slug}` },
    openGraph: {
      title: d.metaTitle,
      description: d.metaDescription,
      images: [{ url: d.heroImg || d.cover }],
    },
  };
}

function matchTours(d) {
  if (!d?.match) return [];
  if (d.match.kind === "all") return packages;
  if (d.match.kind === "city") return packages.filter((p) => p.destinations.includes(d.match.value));
  if (d.match.kind === "category") return packages.filter((p) => p.categories.includes(d.match.value));
  return [];
}

export default function DestinationPage({ params }) {
  const d = getDestination(params.slug);
  if (!d) notFound();

  const tours = matchTours(d).slice(0, 6);
  const guides = posts.slice(0, 4);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Destinations", item: site.url + "/destinations" },
      { "@type": "ListItem", position: 3, name: d.name, item: `${site.url}/destinations/${d.slug}` },
    ],
  };
  const placeLd = {
    "@context": "https://schema.org",
    "@type": d.type === "city" ? "TouristDestination" : "Place",
    name: d.name,
    description: d.metaDescription,
    image: site.url + (d.heroImg || d.cover),
    url: `${site.url}/destinations/${d.slug}`,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (d.faqs || []).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <StructuredData data={breadcrumbLd} />
      <StructuredData data={placeLd} />
      <StructuredData data={faqLd} />

      <PageHeader
        image={d.heroImg || d.cover}
        alt={d.name}
        crumbs={[["Home", "/"], ["Destinations", "/destinations"], [d.name]]}
        title={d.h1}
      />

      {/* Intro */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <div className="max-w-3xl">
            {d.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "font-display text-2xl leading-[36px] text-graphite" : "mt-5 leading-relaxed text-slate"}>
                {p}
              </p>
            ))}

            {/* Highlights */}
            <h2 className="mt-16 font-display text-2xl leading-8 text-graphite md:text-3xl">Highlights</h2>
            <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {d.attractions.map((a) => (
                <div key={a.name} className="border-t border-graphite/10 py-5">
                  <dt className="font-medium text-graphite">{a.name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate">{a.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quick facts */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="surface p-6">
              <h2 className="font-display text-xl leading-7 text-graphite">Good to know</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex gap-3">
                  <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                  <div>
                    <dt className="text-[13px] leading-5 text-muted">Ideal length</dt>
                    <dd className="text-graphite">{d.idealDays}</dd>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Icon name="compass" className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                  <div>
                    <dt className="text-[13px] leading-5 text-muted">Best time</dt>
                    <dd className="text-graphite">{d.bestTime}</dd>
                  </div>
                </div>
              </dl>
              <a href={whatsappLink(`Hi One Trust Travel, I'd like a ${d.name} tour.`)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6 w-full">
                Plan a {d.name} tour
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related tours */}
      {tours.length > 0 && (
        <section className="border-t border-graphite/[0.06] bg-fog py-24">
          <div className="container-x">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite">
                {d.name} tour packages
              </h2>
              <Link href="/packages" className="btn-ghost">All tours</Link>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tours.map((p, i) => (
                <PackageCard key={p.id} pkg={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-24">
        <div className="container-x max-w-3xl">
          <FaqList items={d.faqs} heading={`${d.name} — frequently asked questions`} />
        </div>
      </section>

      {/* Helpful guides */}
      <section className="pb-16">
        <div className="container-x">
          <h2 className="font-display text-2xl leading-8 text-graphite">Helpful guides</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/blog/${g.slug}`}
                className="inline-flex h-9 items-center rounded-lg border border-graphite/10 bg-paper px-3 text-sm text-graphite transition-colors duration-150 hover:border-graphite/20 hover:bg-fog focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-deep"
              >
                {g.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Other destinations */}
      <section className="border-t border-graphite/[0.06] py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl leading-8 text-graphite">Explore more destinations</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {destinations
              .filter((x) => x.slug !== d.slug)
              .map((x) => (
                <Link
                  key={x.slug}
                  href={`/destinations/${x.slug}`}
                  className="inline-flex h-9 items-center rounded-lg border border-graphite/10 bg-paper px-3 text-sm text-graphite transition-colors duration-150 hover:border-graphite/20 hover:bg-fog focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-deep"
                >
                  {x.name}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
