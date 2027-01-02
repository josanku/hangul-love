import { readdirSync } from "node:fs";
import type { NextConfig } from "next";

// Films people can speak about (src/app/api/film): every mp4 in these folders.
const FILM_FILES = ["59", "totlliz/film", "book-films"].flatMap((d) => readdirSync(`public/${d}`).filter((f) => f.endsWith(".mp4")).map((f) => `/${d}/${f}`)).join("\n");

const nextConfig: NextConfig = {
  env: { FILM_FILES },
  async headers() {
    return [
      { source: "/totlliz/fonts/:file", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // The reader that finds Hangul in a photo, on the visitor's own device. A new version gets a new folder (v2)
      { source: "/59/eye/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // Street photos for "Read the real streets". A changed photo gets a new folder (v2)
      { source: "/59/real/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // Calendars people subscribe to from 59한글
      { source: "/59/:file(.*\\.ics)", headers: [{ key: "Content-Type", value: "text/calendar; charset=utf-8" }] },
    ];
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
