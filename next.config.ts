import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,

  // ─── Image optimisation ───────────────────────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31_536_000,          // 1 year
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 64, 128, 256],
  },

  // ─── SWC compiler ────────────────────────────────────────────────
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // ─── Experimental ────────────────────────────────────────────────
  experimental: {
    // Tree-shake large packages to only import the used exports
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },

  webpack(config) {
    return config;
  },
};

export default nextConfig;
