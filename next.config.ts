import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  cacheComponents: true,
  partialPrefetching: true,

  outputFileTracingRoot: process.cwd(),

  turbopack: {
    root: process.cwd(),
  },

  images: {
    qualities: [75, 90],
    formats: ["image/webp"],
  },
};

export default nextConfig;