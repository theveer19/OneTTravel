import "./globals.css";
import { site } from "@/data/site";
import { CurrencyProvider } from "@/components/CurrencyContext";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import TripPlanner from "@/components/TripPlanner";
import Analytics from "@/components/Analytics";
import Clarity from "@/components/Clarity";
import GoogleTagManager from "@/components/GoogleTagManager";
import StructuredData from "@/components/StructuredData";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Premium India Tours & Golden Triangle Packages`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "India tour packages",
    "Golden Triangle tour",
    "Taj Mahal tour",
    "Rajasthan tour packages",
    "private India tours",
    "Varanasi tour",
    "luxury India travel",
    "One Trust Travel",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Premium India Tours`,
    description: site.description,
    images: [{ url: "/img/og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Premium India Tours`,
    description: site.description,
    images: ["/img/og.jpg"],
  },
  alternates: { canonical: site.url },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/img/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/img/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/img/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/img/icons/apple-touch-icon.png",
  },
};

export const viewport = {
  themeColor: "#0d0b08",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const sameAs = Object.values(site.social).filter(Boolean);
  const org = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${site.url}/#organization`,
    name: site.name,
    description: site.description,
    url: `${site.url}/`,
    logo: `${site.url}/img/logo.png`,
    telephone: "+" + site.phoneIntl,
    email: site.email,
    image: site.url + "/img/og.jpg",
    founder: { "@type": "Person", name: "Brajesh Gurjar", url: `${site.url}/about` },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.pin,
      addressCountry: "IN",
    },
    areaServed: [
      "Agra",
      "Taj Mahal",
      "Delhi",
      "Jaipur",
      "Rajasthan",
      "Golden Triangle",
      "Udaipur",
      "Jodhpur",
      "Jaisalmer",
      "Varanasi",
      "Ranthambore",
      "Amritsar",
      "India",
    ].map((name) => ({ "@type": "Place", name })),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-mist font-body text-graphite antialiased">
        <StructuredData data={org} />
        <Analytics />
        <Clarity />
        <GoogleTagManager />
        <CurrencyProvider>
          <SmoothScroll>
            <ScrollProgress />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppButton />
            <TripPlanner />
            <VercelAnalytics />
          </SmoothScroll>
        </CurrencyProvider>
      </body>
    </html>
  );
}
