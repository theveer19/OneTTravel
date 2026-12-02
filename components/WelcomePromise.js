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
    icon: <path d="M12 2v4M12 6l5 14H7l5-14ZM5 20h14M9 11h6M8 15h8" />,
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
    <section className="bg-paper py-24 md:py-32">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">The One Trust welcome</span>
          <h2 className="mt-3 font-display text-4xl font-normal leading-tight tracking-[-0.02em] text-graphite md:text-5xl">
            Little things that cost us thought, and mean a lot to you
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate">
            We don't just move you from monument to monument. These come with every
            journey, because being looked after is half of what makes a trip.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal key={p.title} delay={(i % 4) * 0.05}>
              <div className="h-full rounded-2xl border border-graphite/[0.08] bg-mist p-6">
                <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 text-muted" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {p.icon}
                </svg>
                <h3 className="mt-5 font-display text-xl leading-7 text-graphite">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
