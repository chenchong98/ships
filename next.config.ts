import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    serverActions: {
      bodySizeLimit: "4.3mb",
    },
  },
  async rewrites() {
    return [
      { source: "/certificateverification", destination: "/verify" },
      { source: "/certificateverification/:number", destination: "/verify/:number" },
    ];
  },
};

export default nextConfig;
