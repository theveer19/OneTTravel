import { packages } from "@/data/packages";
import { posts } from "@/data/blog";
import { trips } from "@/data/trips";
import { destinations } from "@/data/destinations";
import { site } from "@/data/site";
import { landingSlugs } from "@/data/landing";

export default function sitemap() {
  const now = new Date();
  const staticRoutes = [
    "",
    "/packages",
    "/destinations",
    "/blog",
    "/trips",
    "/why-choose-us",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const tourRoutes = packages.map((p) => ({
    url: `${site.url}/packages/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogRoutes = posts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.updated),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const tripRoutes = trips.map((t) => ({
    url: `${site.url}/trips/${t.slug}`,
    lastModified: new Date(t.updated),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const destinationRoutes = destinations.map((d) => ({
    url: `${site.url}/destinations/${d.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const landingRoutes = landingSlugs.map((slug) => ({
    url: `${site.url}/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    ...staticRoutes,
    ...landingRoutes,
    ...tourRoutes,
    ...destinationRoutes,
    ...blogRoutes,
    ...tripRoutes,
  ];
}
