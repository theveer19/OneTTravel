import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import FaqList from "@/components/FaqList";
import Icon from "@/components/Icon";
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

      {/* Hero */}
      <section className="relative min-h-[62vh] overflow-hidden pt-32">
        <img src={d.heroImg || d.cover} alt={d.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        <div className="container-x relative flex min-h-[48vh] flex-col justify-end pb-12">
          <nav className="mb-4 flex items-center gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-saffron-light">Home</Link>
            <span>/</span>
            <Link href="/destinations" className="hover:text-saffron-light">Destinations</Link>
          </nav>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
            {d.h1}
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-14 md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_300px]">
          <div className="max-w-3xl">
            {d.intro.map((p, i) => (
              <p key={i} className={`${i === 0 ? "text-lg text-graphite/90" : "mt-4 text-slate"} leading-relaxed`}>
                {p}
              </p>
            ))}

            {/* Highlights */}
            <h2 className="mt-12 font-display text-2xl text-graphite md:text-3xl">Highlights</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {d.attractions.map((a) => (
                <div key={a.name} className="rounded-2xl border border-black/5 bg-paper p-4 shadow-soft">
                  <div className="font-semibold text-graphite">{a.name}</div>
                  <div className="mt-1 text-sm text-slate">{a.text}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick facts */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="surface p-6">
              <h2 className="font-display text-lg text-graphite">Good to know</h2>
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex gap-3">
                  <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-saffron-deep" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate/70">Ideal length</div>
                    <div className="text-graphite">{d.idealDays}</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Icon name="compass" className="mt-0.5 h-4 w-4 shrink-0 text-saffron-deep" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-slate/70">Best time</div>
                    <div className="text-graphite">{d.bestTime}</div>
                  </div>
                </div>
              </div>
              <a href={whatsappLink(`Hi One Trust Travel, I'd like a ${d.name} tour.`)} target="_blank" rel="noopener noreferrer" className="btn-gold mt-6 w-full">
                Plan a {d.name} tour
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Related tours */}
      {tours.length > 0 && (
        <section className="border-t border-black/5 bg-fog py-16 md:py-20">
          <div className="container-x">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl text-graphite md:text-4xl">
                {d.name} tour <span className="text-gradient-gold">packages</span>
              </h2>
              <Link href="/packages" className="btn-ghost">All tours</Link>
            </Reveal>
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {tours.map((p, i) => (
                <PackageCard key={p.id} pkg={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-16">
        <div className="container-x max-w-3xl">
          <FaqList items={d.faqs} heading={`${d.name} — frequently asked questions`} />
        </div>
      </section>

      {/* Helpful guides */}
      <section className="pb-16">
        <div className="container-x">
          <h2 className="font-display text-2xl text-graphite">Helpful guides</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/blog/${g.slug}`}
                className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-graphite transition hover:border-saffron hover:text-saffron-deep"
              >
                {g.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Other destinations */}
      <section className="border-t border-black/5 py-14">
        <div className="container-x">
          <h2 className="font-display text-2xl text-graphite">Explore more destinations</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {destinations
              .filter((x) => x.slug !== d.slug)
              .map((x) => (
                <Link
                  key={x.slug}
                  href={`/destinations/${x.slug}`}
                  className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-graphite transition hover:border-saffron hover:text-saffron-deep"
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
