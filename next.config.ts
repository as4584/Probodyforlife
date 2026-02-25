import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.probodyforlife.com",
      },
      {
        protocol: "https",
        hostname: "probodyforlife.com",
      },
    ],
  },
};

export default nextConfig;
