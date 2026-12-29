"use client";

// Link that reports a click to Google Tag Manager / GA4 (for Google Ads
// conversion tracking of WhatsApp and phone taps), then behaves normally.
export default function TrackedLink({ event = "whatsapp_click", location = "", href, children, className = "", ...rest }) {
  const onClick = () => {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event, location });
      if (typeof window.gtag === "function") window.gtag("event", event, { location });
    } catch {
      /* ignore */
    }
  };
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      onClick={onClick}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
