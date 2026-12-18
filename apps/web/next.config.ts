import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  // Old addresses from the previous site structure (DESIGN.md › Navigation).
  async redirects() {
    return [
      { source: "/work", destination: "/gallery", permanent: true },
      { source: "/about", destination: "/artist", permanent: true },
      { source: "/contact", destination: "/artist#contact", permanent: true },
      { source: "/services", destination: "/booking", permanent: true },
    ];
  },
};

export default nextConfig;
