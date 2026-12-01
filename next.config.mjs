/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Local webp photos live in /public/img. No remote domains needed by default.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
