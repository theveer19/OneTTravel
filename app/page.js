import Link from "next/link";
import FaqList from "@/components/FaqList";
import LeadForm from "@/components/LeadForm";
import Hero from "@/components/home/Hero";
import OfferBand from "@/components/OfferBand";
import WelcomePromise from "@/components/WelcomePromise";
import Reveal from "@/components/Reveal";
import PackageCard from "@/components/PackageCard";
import Parallax from "@/components/Parallax";
import DestinationTile from "@/components/DestinationTile";
import CtaPanel from "@/components/CtaPanel";
import Icon from "@/components/Icon";
import StructuredData from "@/components/StructuredData";
import { featuredPackages, packages } from "@/data/packages";
import { whyChooseUs, experiences, generalFaqs } from "@/data/content";
import { destinations as destPages } from "@/data/destinations";
import { site, whatsappLink } from "@/data/site";

const homeDestinations = [
  "taj-mahal-tours",
  "golden-triangle-tours",
  "rajasthan-tours",
  "jaipur-tours",
  "udaipur-tours",
  "varanasi-tours",
]
  .map((s) => destPages.find((d) => d.slug === s))
  .filter(Boolean);

const guestPhotos = Array.from({ length: 9 }, (_, i) => `/img/guests/guest-${i + 1}.webp`);

export const metadata = {
  title: "Premium India Tours & Golden Triangle Packages",
  description: site.description,
};

export default function HomePage() {
  const generalFaqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: generalFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: packages.slice(0, 10).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: `${site.url}/packages/${p.slug}`,
    })),
  };

  return (
    <>
      <StructuredData data={itemList} />
      <Hero />

      {/* FESTIVE OFFER BAND */}
      <OfferBand />

      {/* FEATURED TOURS */}
      <section id="tours" className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <span className="eyebrow">Signature journeys</span>
              <h2 className="mt-3 max-w-2xl font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite md:text-5xl">
                Our most-loved India tours
              </h2>
            </Reveal>
            <Link href="/packages" className="btn-ghost shrink-0">
              View all {packages.length} tours
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.slice(0, 6).map((p, i) => (
              <PackageCard key={p.id} pkg={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* GET A QUOTE — high on the page because most paid traffic lands here */}
      <section id="quote" className="scroll-mt-24 border-y border-graphite/[0.06] bg-fog py-24 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <span className="eyebrow">Plan your trip</span>
            <h2 className="mt-3 max-w-xl font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite md:text-5xl">
              Tell us what you want to see
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">
              A rough idea is enough &mdash; the cities, roughly when, how many of you. We come back
              with a private itinerary and a price in writing. Nothing to pay for a quote.
            </p>
            <ul className="mt-6 max-w-md space-y-3 text-[15px] leading-relaxed text-slate">
              <li>Every tour private: your own car, driver and licensed guides.</li>
              <li>A 25% deposit confirms the booking; the balance after you arrive in India.</li>
              <li>One price in writing, with what is included and what is not.</li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-slate">
              Prefer to talk? WhatsApp{" "}
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline">
                {site.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${site.email}`} className="underline">
                {site.email}
              </a>
              .
            </p>
          </div>
          <LeadForm page="home" tourOfInterest="" />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="border-y border-graphite/[0.06] bg-fog py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <span className="eyebrow">Why travel with us</span>
            <h2 className="mt-3 font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite md:text-5xl">
              Reasons travellers choose One Trust
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">
              We're small on purpose. The person who plans your trip is the
              person who answers your messages. Here's what that gets you.
            </p>
            <Link href="/why-choose-us" className="btn-ghost mt-8">
              More about our promise
            </Link>
          </Reveal>

          <div className="grid gap-x-10 sm:grid-cols-2">
            {whyChooseUs.map((w, i) => (
              <Reveal key={w.title} delay={(i % 2) * 0.05} className="border-t border-graphite/10 py-6">
                <div className="flex items-center gap-3">
                  <Icon name={w.icon} className="h-5 w-5 shrink-0 text-muted" />
                  <h3 className="font-display text-xl leading-7 text-graphite">{w.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THE ONE TRUST WELCOME (gift, festival, jamming) */}
      <WelcomePromise />

      {/* FOUNDER NOTE */}
      <section className="py-24">
        <div className="container-x max-w-3xl">
          <Reveal>
            <span className="eyebrow">From the founder</span>
            <blockquote className="mt-5 font-display text-2xl leading-snug text-graphite md:text-[32px] md:leading-[44px]">
              “A first trip to India shouldn't mean a packed coach and a rushed
              Taj at midday. I built One Trust Travel so yours won't.”
            </blockquote>
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src="/img/founder.webp" alt="Brajesh Gurjar" className="h-12 w-12 rounded-full object-cover" />
                <div>
                  <div className="font-medium text-graphite">Brajesh Gurjar</div>
                  <div className="text-sm text-muted">Founder · Gwalior, India</div>
                </div>
              </div>
              <Link href="/about" className="group flex shrink-0 items-center gap-1 text-sm font-medium text-saffron-deep hover:underline">
                Read our story
                <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TAJ BAND */}
      <Parallax src="/img/photos/taj-hero-1800.webp" alt="The Taj Mahal and its gardens under a clear morning sky">
        <Reveal>
          <h2 className="font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-cream md:text-[56px] md:leading-[1.08]">
            A private itinerary, shaped around how you travel
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-[28px] text-cream/85">
            Tell us how you like to travel, and we'll shape a private India
            itinerary around it. Your pace, your comfort, your own car and guide.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink("Hi One Trust Travel, I'd like a custom itinerary.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold focus-visible:ring-cream focus-visible:ring-offset-[#120e0a]"
            >
              Design a custom trip
            </a>
            <Link href="/packages" className="btn-ghost-dark">
              Browse tours
            </Link>
          </div>
        </Reveal>
      </Parallax>

      {/* DESTINATIONS */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <span className="eyebrow">Where you'll go</span>
              <h2 className="mt-3 font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite md:text-5xl">
                Iconic destinations
              </h2>
            </Reveal>
            <Link href="/destinations" className="btn-ghost shrink-0">
              All destinations
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeDestinations.map((d, i) => (
              <Reveal key={d.slug} delay={(i % 3) * 0.05}>
                <DestinationTile href={`/destinations/${d.slug}`} image={d.cover} name={d.name} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="border-y border-graphite/[0.06] bg-fog py-24">
        <Reveal className="container-x">
          <h2 className="font-display text-3xl font-normal leading-tight tracking-[-0.02em] text-graphite md:text-4xl">
            Unmissable experiences
          </h2>
        </Reveal>
        <div className="container-x mt-8">
          <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:-mx-8 md:px-8 [scrollbar-width:thin]">
            {experiences.map((e) => (
              <li key={e.title} className="w-72 shrink-0 snap-start">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
                  <img src={e.img} alt={e.title} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <p className="mt-3 text-[15px] leading-5 text-graphite">{e.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REAL TRAVELLERS GALLERY */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Real travellers</span>
            <h2 className="mt-3 font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite md:text-5xl">
              Guests we've hosted
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate">
              A few of the travellers we've guided across India. Many of these
              were snapped on the fast train to Agra, on the way to the Taj.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {guestPhotos.map((src, i) => (
              <Reveal key={src} delay={(i % 3) * 0.05}>
                <div className="aspect-square overflow-hidden rounded-2xl bg-fog">
                  <img
                    src={src}
                    alt={`One Trust Travel guest in India, photo ${i + 1} of ${guestPhotos.length}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StructuredData data={generalFaqLd} />

      {/* FAQ */}
      <section className="border-t border-graphite/[0.06] py-24">
        <div className="container-x max-w-3xl">
          <FaqList items={generalFaqs} />
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaPanel
        title="Ready to see India the right way?"
        text="Send us your dates and ideas. You'll get a clear, all-inclusive quotation and a private itinerary, with no pressure and no hidden costs."
      />
    </>
  );
}
