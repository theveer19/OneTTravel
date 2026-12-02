import Link from "next/link";
import Reveal from "./Reveal";
import { whatsappLink } from "@/data/site";

// Dark closing panel: one sentence, one WhatsApp action, one quiet secondary.
export default function CtaPanel({
  title,
  text,
  primary = { label: "Chat on WhatsApp", wa: undefined },
  secondary = { label: "Request a quote", href: "/contact" },
}) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col gap-8 rounded-2xl bg-[#1a1612] p-8 text-cream md:p-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-3xl">
            <h2 className="font-display text-4xl font-normal leading-tight tracking-[-0.02em] md:text-5xl">{title}</h2>
            {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/75">{text}</p>}
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={whatsappLink(primary.wa)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold focus-visible:ring-cream focus-visible:ring-offset-[#1a1612]"
            >
              {primary.label}
            </a>
            {secondary && (
              <Link href={secondary.href} className="btn-ghost-dark">
                {secondary.label}
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
