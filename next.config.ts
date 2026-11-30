import type { NextConfig } from "next";

// A static export: every page is plain HTML in out/, so the site can be served from any static host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
