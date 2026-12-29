import Link from "next/link";
import { site } from "@/data/site";

// Quiet footer on warm paper.
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-graphite/[0.08] bg-mist">
      <div className="mx-auto max-w-5xl px-6 py-16 text-center">
        <Link href="/" className="inline-flex items-center">
          <img src="/img/logo.png" alt="Onet Trust Travel" className="h-12 w-auto" />
        </Link>

        <nav className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate">
          <Link href="/packages" className="transition-colors duration-150 hover:text-graphite">Tours</Link>
          <Link href="/destinations" className="transition-colors duration-150 hover:text-graphite">Destinations</Link>
          <Link href="/blog" className="transition-colors duration-150 hover:text-graphite">Guides</Link>
          <Link href="/trips" className="transition-colors duration-150 hover:text-graphite">Real trips</Link>
          <Link href="/why-choose-us" className="transition-colors duration-150 hover:text-graphite">Why us</Link>
          <Link href="/about" className="transition-colors duration-150 hover:text-graphite">About</Link>
          <Link href="/contact" className="transition-colors duration-150 hover:text-graphite">Contact</Link>
          <Link href="/privacy" className="transition-colors duration-150 hover:text-graphite">Privacy</Link>
          <a href={`tel:+${site.phoneIntl}`} className="transition-colors duration-150 hover:text-graphite">
            {site.phoneDisplay}
          </a>
        </nav>

        <p className="mx-auto mt-10 max-w-md text-[13px] leading-5 text-muted">
          Private, expertly guided journeys across India. Based in{" "}
          {site.address.city}, {site.address.state}.
        </p>

        <p className="mx-auto mt-5 flex max-w-md flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] leading-5 text-muted">
          <span>Owner-run</span>
          <span aria-hidden className="text-graphite/30">·</span>
          <span>Registered MSME (Udyam), India</span>
          <span aria-hidden className="text-graphite/30">·</span>
          <span>Private cars &amp; licensed guides</span>
        </p>

        <p className="mt-6 text-[13px] leading-5 text-muted">
          © {year} {site.name}. All rights reserved.
        </p>
        <p className="mt-1 text-[13px] leading-5 text-muted">
          Designed by{" "}
          <a
            href="https://www.onetdigitalsolution.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-saffron-deep transition-colors duration-150 hover:underline"
          >
            OneT Digital Solutions
          </a>
        </p>
      </div>
    </footer>
  );
}
