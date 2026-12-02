"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/data/site";
import { categories } from "@/data/packages";
import CurrencyConverter from "./CurrencyConverter";
import LanguageTranslator from "./LanguageTranslator";

const nav = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Tours", mega: true },
  { href: "/destinations", label: "Destinations" },
  { href: "/blog", label: "Guides" },
  { href: "/trips", label: "Trips" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Every page opens on a dark photo header, so the bar starts transparent
  // everywhere and turns into warm paper once you scroll.
  const onHero = !scrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-[80]">
      <div
        className={`mx-auto mt-3 flex max-w-7xl items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-[background-color,border-color,box-shadow] duration-300 md:px-6 ${
          onHero
            ? "border-transparent bg-transparent"
            : "border-graphite/[0.08] bg-paper/95 shadow-card"
        }`}
        style={{ marginInline: "max(1rem, calc((100vw - 80rem)/2 + 1rem))" }}
      >
        {/* Brand logo */}
        <Link href="/" className="flex items-center">
          <img
            src={onHero ? "/img/logo-white.png" : "/img/logo.png"}
            alt="Onet Trust Travel"
            className="h-9 w-auto md:h-10"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                className={`relative inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                  (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href))
                    ? onHero
                      ? "text-saffron-light"
                      : "text-saffron-deep"
                    : onHero
                    ? "text-cream/80 hover:text-cream"
                    : "text-slate hover:text-graphite"
                }`}
              >
                {item.label}
                {item.mega && (
                  <svg viewBox="0 0 24 24" aria-hidden className="ml-1 inline-block h-3.5 w-3.5 align-[-2px] opacity-60" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                )}
              </Link>
              {item.mega && (
                <div className="invisible absolute left-1/2 top-full z-10 w-60 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-xl border border-graphite/[0.08] bg-paper p-2 shadow-card">
                    <Link
                      href="/packages"
                      className="flex h-9 items-center rounded-lg px-3 text-sm font-medium text-graphite transition-colors duration-150 hover:bg-fog"
                    >
                      All tours
                    </Link>
                    <div className="my-1 h-px bg-graphite/[0.08]" />
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/packages?category=${c.slug}`}
                        className="flex h-9 items-center rounded-lg px-3 text-sm text-slate transition-colors duration-150 hover:bg-fog hover:text-graphite"
                      >
                        {c.label}
                      </Link>
                    ))}
                    <div className="my-1 h-px bg-graphite/[0.08]" />
                    <Link
                      href="/destinations"
                      className="flex h-9 items-center rounded-lg px-3 text-sm font-medium text-graphite transition-colors duration-150 hover:bg-fog"
                    >
                      Destinations
                    </Link>
                    {[
                      ["Agra & Taj Mahal", "/destinations/agra-tours"],
                      ["Jaipur", "/destinations/jaipur-tours"],
                      ["Golden Triangle", "/destinations/golden-triangle-tours"],
                      ["Rajasthan", "/destinations/rajasthan-tours"],
                      ["Varanasi", "/destinations/varanasi-tours"],
                    ].map(([label, href]) => (
                      <Link
                        key={href}
                        href={href}
                        className="flex h-9 items-center rounded-lg px-3 text-sm text-slate transition-colors duration-150 hover:bg-fog hover:text-graphite"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <CurrencyConverter onDark={onHero} />
            <LanguageTranslator onDark={onHero} />
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center rounded-lg bg-saffron px-4 text-sm font-medium text-graphite transition-colors duration-150 hover:bg-saffron-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 sm:inline-flex"
          >
            Book Now
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 lg:hidden ${
              onHero ? "border-cream/25 text-cream hover:bg-cream/10" : "border-graphite/10 bg-paper text-graphite hover:bg-fog"
            }`}
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={`px-4 transition-[opacity,transform] duration-200 lg:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0"
        }`}
        style={{ marginInline: "max(1rem, calc((100vw - 80rem)/2 + 1rem))" }}
      >
        <div className="mt-2 max-h-[80vh] overflow-y-auto rounded-xl border border-graphite/[0.08] bg-paper p-3 shadow-card">
          <nav className="flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-11 items-center rounded-lg px-3 text-base transition-colors duration-150 hover:bg-fog ${
                  pathname === item.href ? "font-medium text-saffron-deep" : "text-graphite"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-graphite/[0.08] pt-3">
            <CurrencyConverter />
            <LanguageTranslator />
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-3 w-full"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
