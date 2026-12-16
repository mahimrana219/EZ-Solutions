import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // CMS images on the current live site (until assets are migrated)
      { protocol: "https", hostname: "ez-solutions.co", pathname: "/api/cms-image/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    // Live site uses /services; new IA uses /solutions.
    return [{ source: "/services", destination: "/solutions", permanent: true }];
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
