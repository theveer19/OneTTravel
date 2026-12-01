import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import Price from "@/components/Price";
import Icon from "@/components/Icon";
import FaqList from "@/components/FaqList";
import RazorpayCheckout from "@/components/RazorpayCheckout";
import StructuredData from "@/components/StructuredData";
import { packages, getPackage } from "@/data/packages";
import { getItinerary } from "@/data/itineraries";
import { destinations as destPages } from "@/data/destinations";
import { site, whatsappLink } from "@/data/site";

const destSlugs = new Set(destPages.map((d) => d.slug));

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const pkg = getPackage(params.slug);
  if (!pkg) return { title: "Tour not found" };
  return {
    title: `${pkg.title} — ${pkg.durationLabel}`,
    description: pkg.summary + " " + pkg.description.slice(0, 110),
    keywords: [
      pkg.title,
      `${pkg.title} package`,
      `private ${pkg.durationLabel.toLowerCase()} india tour`,
      ...pkg.destinations.map((d) => `${d} tour`),
      "india tour operator",
      "private india tour",
    ],
    alternates: { canonical: `${site.url}/packages/${pkg.slug}` },
    openGraph: {
      title: `${pkg.title} · ${site.name}`,
      description: pkg.summary,
      images: [{ url: pkg.cover }],
    },
  };
}

export default function PackageDetail({ params }) {
  const pkg = getPackage(params.slug);
  if (!pkg) notFound();

  const related = packages
    .filter((p) => p.id !== pkg.id && p.categories.some((c) => pkg.categories.includes(c)))
    .slice(0, 3);
  const relatedFinal = related.length ? related : packages.filter((p) => p.id !== pkg.id).slice(0, 3);

  const itinerary = getItinerary(pkg.slug);

  const offer = site.offer;
  const bookText =
    `Hi One Trust Travel, I'm interested in the "${pkg.title}" (${pkg.durationLabel}). Please share details.` +
    (offer && offer.enabled ? ` I'd also like the ${offer.percent}% festive offer (code ${offer.code}).` : "");
  const customizeText = `Hi One Trust Travel, I'd like to customise the "${pkg.title}" (${pkg.durationLabel}). I'm thinking of these changes: [your dates / number of travellers / cities to add or drop / hotel level]. Can you tailor the itinerary for me?`;

  const trip = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.summary,
    image: site.url + pkg.cover,
    touristType: "Leisure",
    itinerary: itinerary.length
      ? {
          "@type": "ItemList",
          numberOfItems: itinerary.length,
          itemListElement: itinerary.map((it, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${it.day}: ${it.title}`,
          })),
        }
      : pkg.destinations.map((d, i) => ({
          "@type": "City",
          name: d,
          position: i + 1,
        })),
    offers: {
      "@type": "Offer",
      price: pkg.priceINR,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${site.url}/packages/${pkg.slug}`,
    },
    provider: { "@type": "TravelAgency", name: site.name, url: site.url },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Tours", item: site.url + "/packages" },
      { "@type": "ListItem", position: 3, name: pkg.title, item: `${site.url}/packages/${pkg.slug}` },
    ],
  };

  const faqs = [
    {
      q: "Is this a private tour?",
      a: "Yes. Every One Trust Travel tour is fully private — your own air-conditioned car, driver and licensed local guides. No shared coaches or fixed group departures.",
    },
    {
      q: "Are monument tickets and hotels included?",
      a: `This ${pkg.durationLabel.toLowerCase()} tour includes ${pkg.inclusions.join(", ").toLowerCase()}. Monument entrance fees are advised separately and we handle buying and timing them for you.`,
    },
    {
      q: "Can the itinerary be customised?",
      a: "Absolutely. Tell us your dates, pace and hotel preference and we'll tailor the route — add nights, upgrade hotels, or combine destinations.",
    },
    {
      q: "How do I book or get a quote?",
      a: "Message us on WhatsApp or request a quote through the contact form. You'll get a clear, all-inclusive quotation, usually within a few hours.",
    },
  ];

  return (
    <>
      <StructuredData data={trip} />
      <StructuredData data={breadcrumbLd} />

      {/* HERO (dark photo banner) */}
      <section className="relative min-h-[70vh] overflow-hidden pt-32">
        <img src={pkg.cover} alt={pkg.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
        <div className="container-x relative flex min-h-[55vh] flex-col justify-end pb-14">
          <Reveal>
            <nav className="mb-5 flex items-center gap-2 text-sm text-white/70">
              <Link href="/" className="hover:text-gold-light">Home</Link>
              <span>/</span>
              <Link href="/packages" className="hover:text-gold-light">Tours</Link>
              <span>/</span>
              <span className="text-white/90">{pkg.title}</span>
            </nav>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-gold/50 bg-gold/15 px-4 py-1.5 text-sm font-semibold text-gold-light backdrop-blur">
                {pkg.durationLabel}
              </span>
              {pkg.destinations.map((d) => {
                const slug = `${d.toLowerCase()}-tours`;
                const cls =
                  "rounded-full bg-white/15 px-3 py-1.5 text-sm text-white backdrop-blur transition hover:bg-white/25";
                return destSlugs.has(slug) ? (
                  <Link key={d} href={`/destinations/${slug}`} className={cls}>
                    {d}
                  </Link>
                ) : (
                  <span key={d} className={cls}>
                    {d}
                  </span>
                );
              })}
            </div>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
              {pkg.title}
            </h1>
          </Reveal>
        </div>
      </section>

      {/* BODY (light) */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_380px]">
          {/* Main */}
          <div>
            <Reveal>
              <h2 className="font-display text-2xl text-graphite">Tour overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate">{pkg.description}</p>
            </Reveal>

            {/* Highlights */}
            <Reveal className="mt-12">
              <h3 className="font-display text-xl text-graphite">Trip highlights</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {pkg.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-3 rounded-2xl border border-black/5 bg-paper p-4 shadow-soft">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    <span className="text-sm text-graphite/90">{h}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Day-by-day itinerary */}
            {itinerary.length > 0 && (
              <Reveal className="mt-12">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display text-xl text-graphite">Day-by-day itinerary</h3>
                  <a
                    href={whatsappLink(customizeText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-sm font-semibold text-gold-deep transition hover:bg-gold/20"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                    Customise this itinerary
                  </a>
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate">
                  Every tour is fully private and flexible — add nights, change the pace, upgrade
                  hotels, or swap a city. This is a starting point, not a fixed track. Tell us what
                  you have in mind and we'll tailor it to you.
                </p>
                <ol className="mt-7">
                  {itinerary.map((it, i) => (
                    <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
                      {i < itinerary.length - 1 && (
                        <span className="absolute left-[15px] top-9 h-[calc(100%-1rem)] w-px bg-gold/25" aria-hidden="true" />
                      )}
                      <span className="relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-white shadow-soft">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gold-deep">{it.day}</span>
                        <h4 className="mt-0.5 font-display text-lg text-graphite">{it.title}</h4>
                        <p className="mt-1 text-sm leading-relaxed text-slate">{it.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            {/* Gallery */}
            <Reveal className="mt-12">
              <h3 className="font-display text-xl text-graphite">Gallery</h3>
              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                {pkg.gallery.map((g, i) => (
                  <div
                    key={i}
                    className={`relative overflow-hidden rounded-2xl shadow-soft ${i === 0 ? "col-span-2 row-span-2 md:col-span-2" : ""}`}
                  >
                    <img src={g} alt={`${pkg.title} ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Inclusions */}
            <Reveal className="mt-12">
              <h3 className="font-display text-xl text-graphite">What's included</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {pkg.inclusions.map((inc) => (
                  <span key={inc} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-slate shadow-soft">
                    ✓ {inc}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* FAQ */}
            <Reveal className="mt-12">
              <FaqList items={faqs} />
            </Reveal>
          </div>

          {/* Booking sidebar */}
          <aside className="lg:sticky lg:top-28 lg:h-fit">
            {/* 1) Pay now — secure deposit, price fixed server-side (shows only when Razorpay is on) */}
            <RazorpayCheckout
              tour={{ slug: pkg.slug, title: pkg.title, priceINR: pkg.priceINR }}
            />

            {/* 2) Price & details, then WhatsApp, then Request */}
            <div className="surface mt-4 overflow-hidden p-7">
              <span className="text-xs uppercase tracking-wider text-slate">From / person</span>
              <div className="mt-1 flex items-end gap-2">
                <Price amountINR={pkg.priceINR} className="font-display text-4xl font-semibold text-gold-deep" />
              </div>
              <p className="mt-1 text-xs text-slate/80">Taxes as applicable · prices on request for custom dates</p>

              {offer && offer.enabled && (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold/10 p-3">
                  <span className="text-xl leading-none">🎁</span>
                  <p className="text-xs leading-relaxed text-graphite/90">
                    <span className="font-bold text-gold-deep">{offer.percent}% off</span> this festive
                    season — applied to your final quote with code{" "}
                    <span className="font-semibold">{offer.code}</span>.
                  </p>
                </div>
              )}

              <div className="my-6 h-px bg-black/5" />

              <ul className="space-y-3 text-sm text-slate">
                <li className="flex items-center gap-3"><Icon name="clock" className="h-4 w-4 text-gold-deep" /> {pkg.durationLabel}</li>
                <li className="flex items-center gap-3"><Icon name="pin" className="h-4 w-4 text-gold-deep" /> {pkg.destinations.join(" · ")}</li>
                <li className="flex items-center gap-3"><Icon name="car" className="h-4 w-4 text-gold-deep" /> Private car &amp; licensed guide</li>
              </ul>

              <a
                href={whatsappLink(bookText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-7 w-full"
              >
                Book on WhatsApp
              </a>
              <Link href="/contact" className="btn-ghost mt-3 w-full">
                Request a quote
              </Link>

              <p className="mt-5 text-center text-xs text-slate">
                Or call <a href={`tel:+${site.phoneIntl}`} className="text-gold-deep">{site.phoneDisplay}</a>
              </p>
              <p className="mt-2 text-center text-xs text-slate">
                Want changes?{" "}
                <a
                  href={whatsappLink(customizeText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold-deep hover:underline"
                >
                  Customise this itinerary →
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED */}
      <section className="border-t border-black/5 bg-fog py-20">
        <div className="container-x">
          <Reveal>
            <h2 className="font-display text-3xl text-graphite">You may also like</h2>
          </Reveal>
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedFinal.map((p, i) => (
              <PackageCard key={p.id} pkg={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
