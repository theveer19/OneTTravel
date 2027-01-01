import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";
import Route from "@/components/Route";
import PackageCard from "@/components/PackageCard";
import Price from "@/components/Price";
import Icon from "@/components/Icon";
import FaqList from "@/components/FaqList";
import LeadForm from "@/components/LeadForm";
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
    title: pkg.title,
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

  const usd = Math.round(pkg.priceINR * (site.currencyRates.USD?.rate || 0.012));
  const routeLabel = pkg.destinations.join(" – ");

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
      q: "What is included in this tour?",
      a: `This ${pkg.durationLabel.toLowerCase()} tour includes ${pkg.inclusions.join(", ").toLowerCase()}. We also handle buying and timing your monument entry tickets.`,
    },
    {
      q: "What is not included?",
      a: "International flights, your India e-visa, lunches and dinners, personal expenses and tips are not included. Monument entrance fees are advised separately. Everything that is included is confirmed in your written quote.",
    },
    {
      q: "How much deposit do I pay, and when is the balance due?",
      a: "Only 25% is needed to confirm your booking. You pay the balance in person after you arrive in India and meet your driver — so there is very little risk to you.",
    },
    {
      q: "What kind of car will we travel in?",
      a: "A private, air-conditioned car sized to your group — typically a Toyota Innova Crysta or similar for couples and small groups, with room for luggage.",
    },
    {
      q: "Is a female guide available?",
      a: "Yes, a female travel guide or assistant can be arranged on request — just ask when you enquire. Many first-time and solo female travellers choose this.",
    },
    {
      q: "Is airport pickup included?",
      a: "Yes — your tour is door-to-door. Multi-day tours include arrival and departure airport transfers; day tours are picked up from your Delhi hotel.",
    },
    {
      q: "How do I book or get a quote?",
      a: "Message us on WhatsApp or request a quote through the contact form. You'll get a clear, all-inclusive quotation in US dollars, usually within a few hours.",
    },
  ];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <StructuredData data={trip} />
      <StructuredData data={breadcrumbLd} />
      <StructuredData data={faqLd} />

      <PageHeader
        image={pkg.cover}
        alt={pkg.title}
        crumbs={[["Home", "/"], ["Tours", "/packages"], [pkg.title]]}
        title={pkg.title}
        meta={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>{pkg.durationLabel}</span>
            <span aria-hidden className="text-cream/40">·</span>
            <Route
              stops={pkg.destinations}
              tone="dark"
              renderStop={(d) => {
                const slug = `${d.toLowerCase()}-tours`;
                return destSlugs.has(slug) ? (
                  <Link href={`/destinations/${slug}`} className="underline decoration-cream/30 underline-offset-4 transition-colors duration-150 hover:text-cream hover:decoration-cream">
                    {d}
                  </Link>
                ) : (
                  <span>{d}</span>
                );
              }}
            />
          </div>
        }
      />

      {/* BODY (light) */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
          {/* Main */}
          <div>
            {/* Direct-answer summary (AEO) + quick facts */}
            <div className="mb-12 rounded-2xl border border-graphite/[0.08] bg-paper p-6">
              <p className="leading-relaxed text-graphite">
                The <strong>{pkg.title}</strong> is a {pkg.durationLabel.toLowerCase()} private tour of {routeLabel} with One Trust Travel. You travel in your own air-conditioned car with a driver and licensed local guides, at your own pace, from <strong>${usd} per person</strong>. A 25% deposit confirms your booking and the balance is paid after you arrive in India. A female guide is available on request.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-graphite/[0.06] pt-5 text-sm text-slate">
                <span><strong className="text-graphite">Duration:</strong> {pkg.durationLabel}</span>
                <span><strong className="text-graphite">Route:</strong> {routeLabel}</span>
                <span><strong className="text-graphite">From:</strong> ${usd} per person</span>
              </div>
              <a
                href={whatsappLink(bookText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-5 inline-flex"
              >
                Enquire on WhatsApp
              </a>
            </div>

            <Reveal>
              <h2 className="font-display text-2xl leading-8 text-graphite">Tour overview</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate">{pkg.description}</p>
            </Reveal>

            {/* Highlights */}
            <Reveal className="mt-16">
              <h3 className="font-display text-2xl leading-8 text-graphite">Trip highlights</h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[15px] leading-6 text-graphite">
                    <svg viewBox="0 0 24 24" aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Day-by-day itinerary: drawn as the dotted route */}
            {itinerary.length > 0 && (
              <Reveal className="mt-16">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-display text-2xl leading-8 text-graphite">Day-by-day itinerary</h3>
                  <a
                    href={whatsappLink(customizeText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost h-10 text-sm"
                  >
                    Customise this itinerary
                  </a>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">
                  Every tour is fully private and flexible. Add nights, change the pace, upgrade
                  hotels, or swap a city. This is a starting point, not a fixed track. Tell us what
                  you have in mind and we'll tailor it to you.
                </p>
                <ol className="relative mt-8">
                  <span aria-hidden className="absolute bottom-4 left-[5px] top-2 border-l border-dashed border-graphite/25" />
                  {itinerary.map((it, i) => (
                    <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
                      <span
                        aria-hidden
                        className={`relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full border-2 ${
                          i === 0 ? "border-saffron bg-saffron" : "border-graphite/40 bg-mist"
                        }`}
                      />
                      <div className="min-w-0">
                        <span className="text-[13px] leading-5 text-muted">{it.day}</span>
                        <h4 className="mt-1 font-display text-xl leading-7 text-graphite">{it.title}</h4>
                        <p className="mt-2 text-sm leading-relaxed text-slate">{it.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}

            {/* Gallery */}
            <Reveal className="mt-16">
              <h3 className="font-display text-2xl leading-8 text-graphite">Gallery</h3>
              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                {pkg.gallery.map((g, i) => (
                  <div
                    key={i}
                    className={`overflow-hidden rounded-2xl bg-fog ${i === 0 ? "col-span-2 row-span-2 md:col-span-2" : ""}`}
                  >
                    <img src={g} alt={`${pkg.title}, photo ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Inclusions */}
            <Reveal className="mt-16">
              <h3 className="font-display text-2xl leading-8 text-graphite">What's included</h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-[15px] leading-6 text-graphite">
                    <svg viewBox="0 0 24 24" aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                    {inc}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Pricing table */}
            <Reveal className="mt-16">
              <h3 className="font-display text-2xl leading-8 text-graphite">Pricing</h3>
              <div className="mt-5 overflow-hidden rounded-2xl border border-graphite/[0.08]">
                <table className="w-full text-left text-sm">
                  <thead className="bg-fog text-graphite">
                    <tr>
                      <th className="px-5 py-3 font-medium">Option</th>
                      <th className="px-5 py-3 font-medium">Price per person</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-graphite/[0.06] text-slate">
                    <tr>
                      <td className="px-5 py-3">2 travellers, standard hotels</td>
                      <td className="px-5 py-3 text-graphite">
                        From ${usd}{" "}
                        <span className="text-muted">(₹{pkg.priceINR.toLocaleString("en-IN")})</span>
                      </td>
                    </tr>
                    {/* TODO (data needed): real per-person prices for solo travellers, larger groups,
                        and luxury-hotel tiers. Do not guess — replace "On request" with real figures. */}
                    <tr>
                      <td className="px-5 py-3">Solo traveller, larger groups or luxury hotels</td>
                      <td className="px-5 py-3">On request</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Prices are per person, shown in US dollars (converted from Indian rupees). Your exact,
                all-inclusive quote is confirmed in writing.
              </p>
            </Reveal>

            {/* Plan your trip — internal links to guides */}
            <Reveal className="mt-16">
              <h3 className="font-display text-2xl leading-8 text-graphite">Plan your trip</h3>
              <ul className="mt-5 space-y-2 text-[15px]">
                <li>
                  <Link href="/blog/golden-triangle-tour-cost" className="text-saffron-deep hover:underline">
                    How much a Golden Triangle tour costs
                  </Link>
                </li>
                <li>
                  <Link href="/blog/how-many-days-for-the-golden-triangle" className="text-saffron-deep hover:underline">
                    How many days you need for the Golden Triangle
                  </Link>
                </li>
                <li>
                  <Link href="/blog/india-for-solo-female-travellers" className="text-saffron-deep hover:underline">
                    India for solo female travellers: a safety guide
                  </Link>
                </li>
                <li>
                  <Link href="/blog/best-time-to-visit-india" className="text-saffron-deep hover:underline">
                    The best time to visit India
                  </Link>
                </li>
              </ul>
            </Reveal>

            {/* FAQ */}
            <Reveal className="mt-16">
              <FaqList items={faqs} />
            </Reveal>
          </div>

          {/* Booking sidebar */}
          <aside className="lg:self-start">
            {/* 1) Price & details, then WhatsApp, then Request */}
            <div className="surface p-6">
              <span className="text-[13px] leading-5 text-muted">From, per person</span>
              <Price amountINR={pkg.priceINR} className="mt-1 block text-[32px] font-medium leading-10 tabular-nums text-graphite" />
              <p className="mt-1 text-[13px] leading-5 text-muted">Taxes as applicable · prices on request for custom dates</p>

              {offer && offer.enabled && (
                <p className="mt-4 rounded-xl bg-mist p-4 text-sm leading-6 text-slate">
                  <span className="font-medium text-graphite">{offer.percent}% off</span> this festive
                  season, applied to your final quote with code{" "}
                  <span className="keycap text-graphite">{offer.code}</span>
                </p>
              )}

              <ul className="mt-6 space-y-3 border-t border-graphite/[0.08] pt-6 text-sm text-slate">
                <li className="flex items-center gap-3"><Icon name="clock" className="h-4 w-4 shrink-0 text-muted" /> {pkg.durationLabel}</li>
                <li className="flex items-start gap-3"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-muted" /> <Route stops={pkg.destinations} /></li>
                <li className="flex items-center gap-3"><Icon name="car" className="h-4 w-4 shrink-0 text-muted" /> Private car &amp; licensed guide</li>
              </ul>

              <a
                href={whatsappLink(bookText)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-6 w-full"
              >
                Book on WhatsApp
              </a>
              <Link href="/contact" className="btn-ghost mt-3 w-full">
                Request a quote
              </Link>

              <p className="mt-5 text-center text-[13px] leading-5 text-muted">
                Or call{" "}
                <a href={`tel:+${site.phoneIntl}`} className="text-saffron-deep tabular-nums hover:underline">
                  {site.phoneDisplay}
                </a>
              </p>
              <p className="mt-2 text-center text-[13px] leading-5 text-muted">
                Want changes?{" "}
                <a
                  href={whatsappLink(customizeText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-saffron-deep hover:underline"
                >
                  Customise this itinerary
                </a>
              </p>
            </div>
            {/* 2) Ask a question / get a quote — the low-commitment step.
                   Sits before the payment block on purpose: most visitors want to
                   ask something before they will send money to an operator abroad. */}
            <div className="mt-4" id="enquire">
              <LeadForm page={`package:${pkg.slug}`} tourOfInterest={pkg.title} />
            </div>
            {/* 3) Pay now — secure deposit, price fixed server-side (shows only when Razorpay is on) */}
            <div className="mt-4">
              <RazorpayCheckout
              tour={{ slug: pkg.slug, title: pkg.title, priceINR: pkg.priceINR }}
            />
            </div>

          </aside>
        </div>
      </section>

      {/* RELATED */}
      <section className="border-t border-graphite/[0.06] bg-fog py-24">
        <div className="container-x">
          <Reveal>
            <h2 className="font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite">You may also like</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedFinal.map((p, i) => (
              <PackageCard key={p.id} pkg={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
