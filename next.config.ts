import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Hide the "N" dev badge (dev only; errors still show).
  devIndicators: false,
  // "Years in business" on the site counts from 2019 to the year of the build.
  env: { NEXT_PUBLIC_BUILD_YEAR: String(new Date().getFullYear()) },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Live site uses /services; new IA uses /solutions.
    return [
      { source: "/services", destination: "/solutions", permanent: true },
      // Pricing and Startup pages were removed (client request).
      { source: "/pricing", destination: "/contact", permanent: false },
      { source: "/startup", destination: "/solutions", permanent: false },
    ];
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
