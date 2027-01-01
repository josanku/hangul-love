import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/totlliz/fonts/:file", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  async rewrites() {
    // Serve the standalone p5.js art pieces (copied into public/gallery)
    return [
      { source: "/gallery/:file", destination: "/gallery/:file" },
    ];
  },
};

export default nextConfig;
