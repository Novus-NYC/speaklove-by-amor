import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  devIndicators: false,
  async redirects() {
    return ["about", "gallery", "community", "contact"].map((key) => ({
      source: "/pages/" + key,
      destination: "/" + (key === "about" ? "story" : key),
      permanent: true,
    }));
  },
};
export default nextConfig;
