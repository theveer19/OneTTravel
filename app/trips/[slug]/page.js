import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import StructuredData from "@/components/StructuredData";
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

  const waText = `Hi One Trust Travel! I read "${trip.title}" and would like a similar trip. Please help me plan.`;

  return (
    <>
      <StructuredData data={articleLd} />
      <StructuredData data={breadcrumbLd} />

      {/* Hero */}
      <section className="relative min-h-[60vh] overflow-hidden pt-32">
        <img src={trip.cover} alt={trip.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        <div className="container-x relative flex min-h-[48vh] flex-col justify-end pb-12">
          <nav className="mb-4 flex items-center gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-saffron-light">Home</Link>
            <span>/</span>
            <Link href="/trips" className="hover:text-saffron-light">Real trips</Link>
          </nav>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
            {trip.title}
          </h1>
        </div>
      </section>

      {/* Body + snapshot */}
      <section className="py-14 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px]">
          <article className="max-w-3xl">
            <p className="mb-8 border-l-4 border-saffron pl-5 text-lg leading-relaxed text-graphite/90">
              {trip.excerpt}
            </p>
            {trip.body.map((s, i) => (
              <section key={i} className="mb-8">
                <h2 className="font-display text-2xl text-graphite">{s.h2}</h2>
                {s.paras?.map((p, j) => (
                  <p key={j} className="mt-4 leading-relaxed text-slate">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-2">
                    {s.list.map((li, k) => (
                      <li key={k} className="flex items-start gap-3 text-slate">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Review */}
            {trip.review && (
              <figure className="mt-10 rounded-3xl bg-gradient-to-br from-saffron via-saffron-deep to-rose p-8 text-white">
                <div className="text-white/80">★★★★★</div>
                <blockquote className="mt-3 font-display text-xl leading-relaxed">
                  “{trip.review.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm text-white/85">
                  — {trip.review.name}, {trip.review.from}
                </figcaption>
              </figure>
            )}
          </article>

          {/* Snapshot sidebar */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="surface p-6">
              <h2 className="font-display text-lg text-graphite">Trip snapshot</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {[
                  ["Travellers", trip.snapshot.who],
                  ["From", trip.snapshot.from],
                  ["When", trip.snapshot.when],
                  ["Length", trip.snapshot.days],
                  ["Route", trip.snapshot.route],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs uppercase tracking-wider text-slate/70">{k}</dt>
                    <dd className="text-graphite">{v}</dd>
                  </div>
                ))}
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
      <section className="border-t border-black/5 bg-fog py-14">
        <div className="container-x">
          <h2 className="font-display text-2xl text-graphite">More real trips</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {trips
              .filter((t) => t.slug !== trip.slug)
              .map((t) => (
                <Link
                  key={t.slug}
                  href={`/trips/${t.slug}`}
                  className="group overflow-hidden rounded-3xl border border-black/5 bg-paper shadow-soft transition hover:shadow-card"
                >
                  <img src={t.cover} alt={t.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <p className="p-5 font-display text-lg text-graphite group-hover:text-saffron-deep">{t.title}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
