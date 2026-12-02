import Link from "next/link";

// Photo tile for a destination. Hover deepens the shade; nothing zooms.
export default function DestinationTile({ href, image, name, as: Heading = "span" }) {
  return (
    <Link
      href={href}
      className="group relative block aspect-[5/4] overflow-hidden rounded-2xl bg-fog focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-deep focus-visible:ring-offset-2"
    >
      <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/75 via-[#120e0a]/10 to-transparent" />
      <div className="absolute inset-0 bg-[#120e0a]/0 transition-colors duration-150 group-hover:bg-[#120e0a]/15" />
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-4">
        <Heading className="font-display text-2xl font-normal leading-8 text-cream">{name}</Heading>
        <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 shrink-0 text-cream/70 transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:text-cream" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </div>
    </Link>
  );
}
