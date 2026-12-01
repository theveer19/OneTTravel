import Link from "next/link";
import { site } from "@/data/site";

// Minimal, Apple-style footer — quiet, spacious, little content.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-black/5 bg-mist">
      <div className="mx-auto max-w-5xl px-6 py-16 text-center">
        <Link href="/" className="inline-flex items-center">
          <img src="/img/logo.png" alt="Onet Trust Travel" className="h-12 w-auto" />
        </Link>

        <nav className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate">
          <Link href="/packages" className="transition hover:text-graphite">Tours</Link>
          <Link href="/destinations" className="transition hover:text-graphite">Destinations</Link>
          <Link href="/blog" className="transition hover:text-graphite">Guides</Link>
          <Link href="/trips" className="transition hover:text-graphite">Real Trips</Link>
          <Link href="/why-choose-us" className="transition hover:text-graphite">Why Us</Link>
          <Link href="/about" className="transition hover:text-graphite">About</Link>
          <Link href="/contact" className="transition hover:text-graphite">Contact</Link>
          <a href={`tel:+${site.phoneIntl}`} className="transition hover:text-graphite">
            {site.phoneDisplay}
          </a>
        </nav>

        <p className="mx-auto mt-10 max-w-md text-xs leading-relaxed text-slate/80">
          Private, expertly guided journeys across India. Based in{" "}
          {site.address.city}, {site.address.state}.
        </p>

        <p className="mt-6 text-xs text-slate/60">
          © {year} {site.name}. All rights reserved.
        </p>
        <p className="mt-2 text-xs text-slate/60">
          Designed by{" "}
          <a
            href="https://www.onetdigitalsolution.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-saffron-deep transition hover:text-saffron"
          >
            OneT Digital Solutions
          </a>
        </p>
      </div>
    </footer>
  );
}
