import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/explore", destination: "/", permanent: false },
      { source: "/contact", destination: "/", permanent: false },
      { source: "/projects", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
