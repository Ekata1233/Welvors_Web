import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,

  partialPrefetching: true,

  // ==========================================
  // IMAGEKIT IMAGE CONFIGURATION
  // ==========================================

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/r0vb3de74/**",
      },
    ],
  },

  // ==========================================
  // TURBOPACK CONFIGURATION
  // ==========================================

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;