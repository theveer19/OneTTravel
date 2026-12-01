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

  // Transparent, light-on-dark styling only over the homepage hero.
  const onHero = pathname === "/" && !scrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-[80]">
      <div
        className={`mx-auto mt-3 flex max-w-7xl items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-500 md:px-6 ${
          onHero
            ? "border-transparent bg-transparent"
            : scrolled
            ? "border-black/5 bg-white/80 shadow-soft backdrop-blur-xl"
            : "border-black/5 bg-white/70 backdrop-blur-xl"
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
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                  pathname === item.href
                    ? onHero
                      ? "text-gold-light"
                      : "text-gold-deep"
                    : onHero
                    ? "text-white/85 hover:text-white"
                    : "text-slate hover:text-graphite"
                }`}
              >
                {item.label}
                {item.mega && (
                  <span className="ml-1 inline-block text-[9px] opacity-60">▾</span>
                )}
              </Link>
              {item.mega && (
                <div className="invisible absolute left-1/2 top-full z-10 w-60 -translate-x-1/2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-2xl border border-black/5 bg-white/95 p-2 shadow-card backdrop-blur-xl">
                    <Link
                      href="/packages"
                      className="block rounded-xl px-3 py-2 text-sm font-semibold text-gold-deep hover:bg-black/[0.04]"
                    >
                      All Tours →
                    </Link>
                    <div className="my-1 h-px bg-black/5" />
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/packages?category=${c.slug}`}
                        className="block rounded-xl px-3 py-2 text-sm text-slate transition hover:bg-black/[0.04] hover:text-graphite"
                      >
                        {c.label}
                      </Link>
                    ))}
                    <div className="my-1 h-px bg-black/5" />
                    <Link
                      href="/destinations"
                      className="block rounded-xl px-3 py-2 text-sm font-semibold text-gold-deep hover:bg-black/[0.04]"
                    >
                      Destinations →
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
                        className="block rounded-xl px-3 py-2 text-sm text-slate transition hover:bg-black/[0.04] hover:text-graphite"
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
            className="hidden rounded-full bg-gradient-to-r from-gold-light to-gold-deep px-5 py-2.5 text-sm font-semibold text-ink shadow-gold transition hover:brightness-105 sm:inline-block"
          >
            Book Now
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden ${
              onHero ? "border-white/30 bg-white/10 text-white" : "border-black/10 bg-white text-graphite"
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
        className={`overflow-hidden px-4 transition-all duration-500 lg:hidden ${
          open ? "max-h-[90vh] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ marginInline: "max(1rem, calc((100vw - 80rem)/2 + 1rem))" }}
      >
        <div className="mt-2 rounded-2xl border border-black/5 bg-white/95 p-4 shadow-card backdrop-blur-xl">
          <nav className="flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3 py-3 text-base font-medium ${
                  pathname === item.href ? "text-gold-deep" : "text-graphite"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-black/5 pt-3">
            <CurrencyConverter />
            <LanguageTranslator />
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-full bg-gradient-to-r from-gold-light to-gold-deep px-5 py-3 text-center text-sm font-semibold text-ink"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
