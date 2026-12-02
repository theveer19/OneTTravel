import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import StructuredData from "@/components/StructuredData";
import PageHeader from "@/components/PageHeader";
import StoryCard from "@/components/StoryCard";
import Route from "@/components/Route";
import { trips, getTrip } from "@/data/trips";
import { getPackage } from "@/data/packages";
import { site, whatsappLink } from "@/data/site";

export function generateStaticParams() {
  return trips.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }) {
  const trip = getTrip(params.slug);
  if (!trip) return { title: "Trip not found" };
  return {
    title: trip.metaTitle || trip.title,
    description: trip.metaDescription,
    alternates: { canonical: `${site.url}/trips/${trip.slug}` },
    openGraph: {
      type: "article",
      title: trip.title,
      description: trip.metaDescription,
      images: [{ url: trip.cover }],
    },
  };
}

export default function TripDetail({ params }) {
  const trip = getTrip(params.slug);
  if (!trip) notFound();

  const tour = getPackage(trip.relatedTour);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: trip.title,
    description: trip.metaDescription,
    image: site.url + trip.cover,
    datePublished: trip.date,
    dateModified: trip.updated,
    author: { "@type": "Organization", name: site.name },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: site.url + "/img/logo.png" },
    },
    mainEntityOfPage: `${site.url}/trips/${trip.slug}`,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Real trips", item: site.url + "/trips" },
      { "@type": "ListItem", position: 3, name: trip.title, item: `${site.url}/trips/${trip.slug}` },
    ],
  };

  const waText = `Hi One Trust Travel, I read "${trip.title}" and would like a similar trip. Please help me plan.`;

  return (
    <>
      <StructuredData data={articleLd} />
      <StructuredData data={breadcrumbLd} />

      <PageHeader
        image={trip.cover}
        alt={trip.title}
        crumbs={[["Home", "/"], ["Real trips", "/trips"], [trip.snapshot.from]]}
        title={trip.title}
        meta={<Route stops={trip.snapshot.route} tone="dark" />}
      />

      {/* Body + snapshot */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <article className="max-w-3xl">
            <p className="mb-12 font-display text-2xl leading-[36px] text-graphite">
              {trip.excerpt}
            </p>
            {trip.body.map((s, i) => (
              <section key={i} className="mb-10">
                <h2 className="font-display text-2xl leading-8 text-graphite">{s.h2}</h2>
                {s.paras?.map((p, j) => (
                  <p key={j} className="mt-4 leading-relaxed text-slate">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-2">
                    {s.list.map((li, k) => (
                      <li key={k} className="flex items-start gap-3 text-slate">
                        <span aria-hidden className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-graphite/40" />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Review */}
            {trip.review && (
              <figure className="mt-12 rounded-2xl bg-[#1a1612] p-8 text-cream md:p-10">
                <blockquote className="font-display text-2xl leading-[36px]">“{trip.review.quote}”</blockquote>
                <figcaption className="mt-6 text-sm leading-5 text-cream/65">
                  {trip.review.name}, {trip.review.from}
                </figcaption>
              </figure>
            )}
          </article>

          {/* Snapshot sidebar */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="surface p-6">
              <h2 className="font-display text-xl leading-7 text-graphite">Trip snapshot</h2>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ["Travellers", trip.snapshot.who],
                  ["From", trip.snapshot.from],
                  ["When", trip.snapshot.when],
                  ["Length", trip.snapshot.days],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[13px] leading-5 text-muted">{k}</dt>
                    <dd className="mt-0.5 text-graphite">{v}</dd>
                  </div>
                ))}
                <div>
                  <dt className="text-[13px] leading-5 text-muted">Route</dt>
                  <dd className="mt-0.5 text-graphite"><Route stops={trip.snapshot.route} /></dd>
                </div>
              </dl>

              <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6 w-full">
                Plan a similar trip
              </a>
              {tour && (
                <Link href={`/packages/${tour.slug}`} className="btn-ghost mt-3 w-full">
                  Based on: {tour.durationLabel} tour
                </Link>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* More trips */}
      <section className="border-t border-graphite/[0.06] bg-fog py-24">
        <div className="container-x">
          <h2 className="font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite">More real trips</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {trips
              .filter((t) => t.slug !== trip.slug)
              .map((t) => (
                <StoryCard
                  key={t.slug}
                  href={`/trips/${t.slug}`}
                  image={t.cover}
                  title={t.title}
                  meta={t.snapshot.from}
                  aside={t.snapshot.days}
                  cta="Read the trip"
                />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
