import { site, whatsappLink } from "@/data/site";

// Festive seasonal offer band. Renders only when site.offer.enabled is true.
export default function OfferBand() {
  const offer = site.offer;
  if (!offer || !offer.enabled) return null;

  const waText = `Hi One Trust Travel, I'd like to claim the ${offer.percent}% festive offer (code ${offer.code}). Please share tour options and a quote.`;

  return (
    <section className="relative overflow-hidden">
      <div className="bg-gradient-to-r from-[#b23a0e] via-[#d9661a] to-[#1f7a4d]">
        <div className="container-x flex flex-col items-center gap-5 py-8 text-center md:flex-row md:justify-between md:gap-8 md:text-left">
          <div className="flex items-center gap-4">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/15 text-3xl backdrop-blur sm:flex">
              🎁
            </span>
            <div>
              <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
                {offer.badge}
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">
                {offer.headline}
              </h2>
              <p className="mt-1 text-sm text-white/85">
                {offer.sub} Use code{" "}
                <span className="font-bold text-white">{offer.code}</span> · {offer.until}.
              </p>
            </div>
          </div>
          <a
            href={whatsappLink(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-white px-7 py-3 text-sm font-bold text-[#b23a0e] shadow-lg transition hover:scale-[1.03] hover:bg-white/95"
          >
            Claim {offer.percent}% off
          </a>
        </div>
      </div>
    </section>
  );
}
