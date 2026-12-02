import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <PageHeader
      image="/img/photos/jaisalmer-city-1600.webp"
      alt="Jaisalmer's golden sandstone old city"
      eyebrow="Page not found"
      title="This path leads nowhere"
      intro="The page you're looking for has wandered off the map. Try the tours, or head back to the start."
      tall
    >
      <Link href="/packages" className="btn-gold focus-visible:ring-cream focus-visible:ring-offset-[#120e0a]">
        Browse tours
      </Link>
      <Link href="/" className="btn-ghost-dark">
        Back home
      </Link>
    </PageHeader>
  );
}
