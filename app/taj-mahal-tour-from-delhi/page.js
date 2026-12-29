import LandingPage from "@/components/LandingPage";
import { landingPages } from "@/data/landing";
import { site } from "@/data/site";

const page = landingPages["taj-mahal-tour-from-delhi"];

export const metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  alternates: { canonical: `${site.url}/${page.slug}` },
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
    url: `${site.url}/${page.slug}`,
    images: [{ url: page.hero }],
  },
};

export default function Page() {
  return <LandingPage page={page} />;
}
