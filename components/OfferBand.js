import { site, whatsappLink } from "@/data/site";

// Festive seasonal offer band. Renders only when site.offer.enabled is true.
export default function OfferBand() {
  const offer = site.offer;
  if (!offer || !offer.enabled) return null;

  const waText = `Hi One Trust Travel, I'd like to claim the ${offer.percent}% festive offer (code ${offer.code}). Please share tour options and a quote.`;

  return (
    <section className="border-t border-cream/10 bg-[#1a1612] text-cream">
      <div className="container-x flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="max-w-3xl">
          <p className="text-sm leading-5 text-cream/60">{offer.badge}</p>
          <h2 className="mt-2 font-display text-2xl font-normal leading-8 md:text-[28px] md:leading-9">
            {offer.headline}
          </h2>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-6 text-cream/70">
            <span>{offer.sub}</span>
            <span className="flex items-center gap-2">
              Use code <span className="keycap text-cream">{offer.code}</span>
            </span>
            <span aria-hidden>·</span>
            <span>{offer.until}</span>
          </p>
        </div>
        <a
          href={whatsappLink(waText)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold shrink-0 self-start focus-visible:ring-cream focus-visible:ring-offset-[#1a1612] md:self-auto"
        >
          Claim {offer.percent}% off
        </a>
      </div>
    </section>
  );
}
