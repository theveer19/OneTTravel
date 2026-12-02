import Link from "next/link";

// Card for trips and guides. Same build as the tour card: photo, quiet meta,
// serif title, short text, one link.
export default function StoryCard({ href, image, title, meta, aside, text, cta = "Read more" }) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-graphite/[0.08] bg-paper transition-shadow duration-150 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-deep focus-visible:ring-offset-2"
    >
      <div className="aspect-[16/10] overflow-hidden bg-fog">
        <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {(meta || aside) && (
          <div className="flex items-center justify-between gap-4 text-[13px] leading-5 text-muted">
            <span className="text-slate">{meta}</span>
            {aside && <span className="shrink-0">{aside}</span>}
          </div>
        )}
        <h2 className="mt-3 font-display text-xl leading-7 text-graphite transition-colors duration-150 group-hover:text-saffron-deep">
          {title}
        </h2>
        {text && <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{text}</p>}
        <span className="mt-5 flex items-center gap-1 border-t border-graphite/[0.08] pt-4 text-[13px] font-medium leading-5 text-saffron-deep">
          {cta}
          <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
