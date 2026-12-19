import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export (out/) for hosting on Cloudflare Workers static assets.
  output: "export",
};

export default nextConfig;
