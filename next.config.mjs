/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local webp photos live in /public/img. No remote domains needed by default.
    formats: ["image/avif", "image/webp"],
  },
  // 301s for thin destination guides removed in the Dec 2026 SEO cleanup.
  // Each points to its stronger destination landing page so the intent survives.
  async redirects() {
    return [
      { source: "/blog/goa-travel-guide", destination: "/destinations/goa-tours", permanent: true },
      { source: "/blog/hampi-travel-guide", destination: "/destinations/hampi-tours", permanent: true },
      { source: "/blog/pondicherry-travel-guide", destination: "/destinations/pondicherry-tours", permanent: true },
      { source: "/blog/mysore-travel-guide", destination: "/destinations/mysore-tours", permanent: true },
      { source: "/blog/rishikesh-tour-package-guide", destination: "/destinations/rishikesh-tours", permanent: true },
      { source: "/blog/ladakh-tour-package-guide", destination: "/destinations/ladakh-tours", permanent: true },
      { source: "/blog/dharamshala-tour-package-guide", destination: "/destinations/dharamshala-tours", permanent: true },
      { source: "/blog/kashmir-tour-package-guide", destination: "/destinations/srinagar-tours", permanent: true },
      { source: "/blog/buddhist-circuit-tour-guide", destination: "/destinations/buddhist-circuit-tours", permanent: true },
      { source: "/blog/khajuraho-tour-package-guide", destination: "/destinations/khajuraho-tours", permanent: true },
      { source: "/blog/pushkar-tour-package-guide", destination: "/destinations/pushkar-tours", permanent: true },
    ];
  },
};

export default nextConfig;
