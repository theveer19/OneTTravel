import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="text-center">
        <div className="font-display text-8xl font-semibold text-gradient-gold">404</div>
        <h1 className="mt-4 font-display text-3xl text-graphite">This path leads nowhere</h1>
        <p className="mt-3 text-slate">
          The page you're looking for has wandered off the map.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-gold">Back home</Link>
          <Link href="/packages" className="btn-ghost">Browse tours</Link>
        </div>
      </div>
    </section>
  );
}
