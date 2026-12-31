import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/portfolio", destination: "/our-work", permanent: true }]; // address used by the previous site
  },
};

export default nextConfig;
