import type { NextConfig } from "next";

// Built as a fully static site (the `out/` folder) and served by Netlify.
// Security headers and caching live in netlify.toml, because static exports can't set headers.
const nextConfig: NextConfig = {
  output: "export",
  agentRules: false,
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
