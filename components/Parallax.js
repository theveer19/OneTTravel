// Full-bleed photo band with text over it. Static: the photo carries the moment,
// so it does not drift or zoom on scroll. (Name kept so existing pages keep working.)
export default function Parallax({ src, alt, children, height = "min-h-[80vh]" }) {
  return (
    <section className={`relative isolate flex items-center justify-center overflow-hidden ${height}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[#120e0a]/50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#120e0a]/60 via-transparent to-[#120e0a]/30" />
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">{children}</div>
    </section>
  );
}
