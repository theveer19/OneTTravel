import Reveal from "@/components/Reveal";

// "The One Trust welcome" — the human extras that come with every booking.
const promises = [
  {
    title: "Welcomed the Indian way",
    detail:
      "When you land, you're greeted the traditional way — a marigold garland and a tilak — so your journey begins with warmth, not a name-board in a crowd.",
    icon: (
      <path d="M12 3c2 3 2 6 0 9-2-3-2-6 0-9ZM5 12c3 0 5 1 7 3-3 1-6 0-7-3Zm14 0c-1 3-4 4-7 3 2-2 4-3 7-3ZM12 13v8" />
    ),
  },
  {
    title: "A surprise gift, every booking",
    detail:
      "Every traveller leaves with a small, handpicked keepsake of India — a little thank-you you won't see coming, chosen for the places you've been.",
    icon: (
      <>
        <rect x="3" y="8" width="18" height="13" rx="1" />
        <path d="M12 8v13M3 12h18M12 8S9 3 6.5 4.5 9 8 12 8Zm0 0s3-5 5.5-3.5S15 8 12 8Z" />
      </>
    ),
  },
  {
    title: "Celebrate a festival with us",
    detail:
      "Time your trip with Holi's colours, Diwali's lamps or a village fair, and we'll weave the celebration into your route — the India most tours drive straight past.",
    icon: (
      <path d="M12 2v4M12 6l5 14H7l5-14ZM5 20h14M9 11h6M8 15h8" />
    ),
  },
  {
    title: "Late-night chai & jamming",
    detail:
      "Rooftop evenings of acoustic music, local sweets and chai under the stars — the slow, unscripted hours that turn a tour into a memory.",
    icon: (
      <path d="M9 18V6l10-2v12M9 10l10-2M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm10-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    ),
  },
];

export default function WelcomePromise() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="container-x">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-wider text-gold-deep">
            The One Trust welcome
          </span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-graphite md:text-4xl">
            Little things that cost us thought, and mean a lot to you
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate">
            We don't just move you from monument to monument. These come with every
            journey — because being looked after is half of what makes a trip unforgettable.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={(i % 4) * 0.08}>
              <div className="h-full rounded-3xl border border-black/5 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/12 text-gold-deep">
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {p.icon}
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-lg text-graphite">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
