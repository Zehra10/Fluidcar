import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // When WordPress is connected, allow-list its media host here, e.g.
  // images: { remotePatterns: [new URL("https://cms.example.org/wp-content/uploads/**")] },
};

export default nextConfig;
