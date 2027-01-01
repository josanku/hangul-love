import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/totlliz/fonts/:file", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }];
  },
  async redirects() {
    // The artist's own handwriting lives at hangulart.com now. Temporary, so it can come back.
    const to = "https://www.hangulart.com/pulche";
    return [
      { source: "/pulche", destination: to, permanent: false },
      { source: "/en/59", destination: "/59", permanent: false },
      { source: "/hansul", destination: "/onsul", permanent: false },
    ];
  },
  async rewrites() {
    // Serve the standalone p5.js art pieces (copied into public/gallery)
    return [
      { source: "/gallery/:file", destination: "/gallery/:file" },
      // 59한글: self-contained pages, put there by scripts/put59.mjs
      { source: "/59", destination: "/59/index.html" },
      { source: "/59/ko", destination: "/59/ko.html" },
    ];
  },
};

export default nextConfig;
