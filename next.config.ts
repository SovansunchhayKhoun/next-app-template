import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    serverActions: {
      bodySizeLimit: "300mb"
    }
  },
  logging: {
    fetches: {
      fullUrl: true
    }
  }
};

export default nextConfig;
