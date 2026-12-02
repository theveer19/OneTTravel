import Link from "next/link";

// Photo header used at the top of every page. Same warm-ink scrims and type
// as the homepage hero, so every page opens the same way.
export default function PageHeader({
  image,
  alt = "",
  crumbs = [],
  eyebrow,
  title,
  intro,
  meta,
  children,
  tall = false,
  position = "center",
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#120e0a]">
      {image && (
        <img
          src={image}
          alt={alt}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          style={{ objectPosition: position }}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#120e0a]/80 via-[#120e0a]/50 to-[#120e0a]/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#120e0a]/75 via-transparent to-[#120e0a]/45" />

      <div
        className={`container-x flex flex-col justify-end pb-12 pt-32 md:pb-16 md:pt-40 ${
          tall ? "min-h-[64vh] md:min-h-[72vh]" : "min-h-[52vh] md:min-h-[60vh]"
        }`}
      >
        <div className="max-w-3xl">
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm leading-5 text-cream/60">
              {crumbs.map(([label, href], i) => (
                <span key={label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {href ? (
                    <Link href={href} className="transition-colors duration-150 hover:text-cream">
                      {label}
                    </Link>
                  ) : (
                    <span className="text-cream/85">{label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <p className="mb-4 text-sm font-medium leading-5 text-saffron-light">{eyebrow}</p>}
          <h1 className="font-display text-[40px] font-normal leading-[1.08] tracking-[-0.02em] text-cream sm:text-5xl md:text-[64px] md:leading-[1.05] md:tracking-[-0.03em]">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-[36rem] text-lg leading-[28px] text-cream/85 md:text-xl md:leading-[30px]">
              {intro}
            </p>
          )}
          {meta && <div className="mt-6 text-[15px] leading-6 text-cream/80">{meta}</div>}
          {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
