import Link from "next/link";
import Icon from "@/components/Icon";
import Price from "@/components/Price";
import FaqList from "@/components/FaqList";
import LeadForm from "@/components/LeadForm";
import TrackedLink from "@/components/TrackedLink";
import StructuredData from "@/components/StructuredData";
import { getPackage } from "@/data/packages";
import { getItinerary } from "@/data/itineraries";
import { site, whatsappLink } from "@/data/site";

const trust = [
  { icon: "car", title: "Private car and driver", text: "Your own air-conditioned car. No shared coaches." },
  { icon: "badge", title: "Licensed local guides", text: "Expert English-speaking guides at every monument." },
  { icon: "receipt", title: "One honest price", text: "A clear written quote with what is included." },
  { icon: "chat", title: "Only 25% to confirm", text: "Pay the balance in person after you arrive." },
];

const steps = [
  { n: "1", title: "Tell us your plan", text: "Share your dates, cities and group size using the form or WhatsApp." },
  { n: "2", title: "Get your quote", text: "We reply within a few hours with a tailored itinerary and price." },
  { n: "3", title: "Confirm and travel", text: "Pay 25% to confirm. Meet your driver and guide when you land." },
];

const baseFaqs = [
  {
    q: "Is this a private tour?",
    a: "Yes. Every One Trust Travel tour is fully private, with your own car, driver and licensed guides. There are no shared coaches and no fixed group departures.",
  },
  {
    q: "How much is the deposit, and when do I pay the rest?",
    a: "Only 25% is needed to confirm your booking. You pay the balance in person after you arrive in India and meet your driver.",
  },
  {
    q: "What is not included?",
    a: "International flights, your India e-visa, most lunches and dinners, personal expenses and tips are not included. Monument entrance fees are advised separately. Your written quote lists exactly what is included.",
  },
  {
    q: "Can the itinerary be changed?",
    a: "Yes. Every itinerary is customisable. Tell us what to add, drop or slow down and we will adjust the route, hotels and price.",
  },
  {
    q: "How quickly will I get a quote?",
    a: "Usually within a few hours, 7 days a week. For the fastest reply, message us on WhatsApp.",
  },
];

export default function LandingPage({ page }) {
  const pkgs = page.packageSlugs.map(getPackage).filter(Boolean);
  const itinerary = getItinerary(page.itinerarySlug);
  const faqs = [...page.faqs, ...baseFaqs];
  const waText = `Hi One Trust Travel, I'm interested in the ${page.tourOfInterest}. Please send me details and a quote.`;
  const url = `${site.url}/${page.slug}`;

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: page.h1, item: url },
    ],
  };

  return (
    <>
      <StructuredData data={faqLd} />
      <StructuredData data={breadcrumbLd} />

      {/* Hero + form */}
      <section className="relative isolate overflow-hidden bg-graphite pt-28 pb-12 md:pt-36 md:pb-16">
        <img
          src={page.hero}
          alt={page.heroAlt}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-graphite/90 via-graphite/70 to-graphite/40" />
        <div className="container-x grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="text-cream">
            <p className="eyebrow !text-saffron">{page.eyebrow}</p>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl md:leading-[1.1]">{page.h1}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-cream/85 md:text-lg">{page.sub}</p>
            <ul className="mt-6 grid gap-2 text-[15px] text-cream/90 sm:grid-cols-2">
              {page.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <svg viewBox="0 0 24 24" aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-saffron" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <TrackedLink href={whatsappLink(waText)} event="whatsapp_click" location="hero" className="btn-gold">
                Chat on WhatsApp
              </TrackedLink>
              <a href="#quote" className="btn-ghost-dark lg:hidden">Get a free quote</a>
            </div>
            <p className="mt-4 text-sm text-cream/70">Owner-run in India · Registered MSME (Udyam) · Replies within a few hours</p>
          </div>
          <div id="quote" className="scroll-mt-24">
            <LeadForm page={page.slug} tourOfInterest={page.tourOfInterest} />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-graphite/[0.08] bg-paper">
        <div className="container-x grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((t) => (
            <div key={t.title} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron/15 text-saffron-deep">
                <Icon name={t.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium text-graphite">{t.title}</p>
                <p className="mt-0.5 text-sm leading-5 text-slate">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tours */}
      <section className="container-x py-14 md:py-20">
        <h2 className="font-display text-3xl leading-10 text-graphite md:text-4xl">Popular tours</h2>
        <p className="mt-2 max-w-2xl text-slate">Prices are per person. We tailor every tour to your dates, group size and hotel level, and send one written quote.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pkgs.map((p) => (
            <article key={p.slug} className="flex flex-col overflow-hidden rounded-2xl border border-graphite/[0.08] bg-paper">
              <div className="aspect-[4/3] overflow-hidden bg-fog">
                <img src={p.cover} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[13px] leading-5 text-muted">{p.durationLabel} · {p.destinations.join(" · ")}</p>
                <h3 className="mt-1 font-display text-xl leading-7 text-graphite">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate">{p.summary}</p>
                <p className="mt-4 text-sm text-muted">
                  From <Price amountINR={p.priceINR} className="text-lg font-semibold text-graphite" /> per person
                </p>
                <div className="mt-4 flex gap-3">
                  <a href="#quote" className="btn-gold flex-1 !h-11">Get a quote</a>
                  <Link href={`/packages/${p.slug}`} className="btn-ghost !h-11 px-4">Details</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate">
          Looking for something different?{" "}
          <Link href="/packages" className="font-medium text-saffron-deep underline underline-offset-4">See all tours</Link>{" "}
          or tell us your plan and we will build it.
        </p>
      </section>

      {/* Itinerary */}
      {itinerary.length > 0 && (
        <section className="bg-paper py-14 md:py-20">
          <div className="container-x max-w-4xl">
            <h2 className="font-display text-3xl leading-10 text-graphite md:text-4xl">{page.itineraryHeading}</h2>
            <ol className="mt-8 space-y-5 border-l border-graphite/10 pl-6">
              {itinerary.map((it, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-saffron" aria-hidden />
                  <p className="text-[13px] font-medium uppercase tracking-wide text-saffron-deep">{it.day}</p>
                  <h3 className="mt-0.5 font-medium text-graphite">{it.title}</h3>
                  <p className="mt-1 text-[15px] leading-6 text-slate">{it.detail}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <a href="#quote" className="btn-gold">Customise this itinerary</a>
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="container-x py-14 md:py-20">
        <h2 className="font-display text-3xl leading-10 text-graphite md:text-4xl">How it works</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="surface p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron font-medium text-graphite">{s.n}</span>
              <h3 className="mt-4 font-medium text-graphite">{s.title}</h3>
              <p className="mt-1 text-[15px] leading-6 text-slate">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x max-w-4xl pb-14 md:pb-20">
        <FaqList items={faqs} />
      </section>

      {/* Final CTA */}
      <section className="bg-graphite py-14 text-center text-cream">
        <div className="container-x max-w-2xl">
          <h2 className="font-display text-3xl leading-10 md:text-4xl">Ready to plan your trip?</h2>
          <p className="mt-3 text-cream/80">Tell us your dates and we will send a clear, all-inclusive quote within a few hours.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#quote" className="btn-gold">Get my free quote</a>
            <TrackedLink href={whatsappLink(waText)} event="whatsapp_click" location="footer_cta" className="btn-ghost-dark">
              Chat on WhatsApp
            </TrackedLink>
            <TrackedLink href={`tel:+${site.phoneIntl}`} event="phone_click" location="footer_cta" className="btn-ghost-dark">
              Call {site.phoneDisplay}
            </TrackedLink>
          </div>
        </div>
      </section>

      {/* Sticky mobile action bar (leaves room for the floating WhatsApp bubble) */}
      <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-graphite/10 bg-paper/95 py-2.5 pl-4 pr-24 backdrop-blur md:hidden">
        <div className="flex gap-3">
          <a href="#quote" className="btn-gold flex-1 !h-11">Get a free quote</a>
          <TrackedLink href={`tel:+${site.phoneIntl}`} event="phone_click" location="sticky_bar" className="btn-ghost !h-11 px-4" aria-label="Call us">
            Call
          </TrackedLink>
        </div>
      </div>
      <div className="h-16 md:hidden" aria-hidden />
    </>
  );
}
