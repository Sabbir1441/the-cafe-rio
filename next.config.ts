import type { NextConfig } from "next";

// Static export: the whole site builds to /out and can be hosted anywhere
// (cPanel, Netlify, Vercel, Cloudflare Pages) without a Node server.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // One 404 page for both language trees (we use two root layouts).
  experimental: { globalNotFound: true },
};

export default nextConfig;
