import { readdirSync } from "node:fs";
import type { NextConfig } from "next";

// Films people can speak about (src/app/api/film): every mp4 in these folders.
const FILM_FILES = ["59", "totlliz/film", "book-films"].flatMap((d) => readdirSync(`public/${d}`).filter((f) => f.endsWith(".mp4")).map((f) => `/${d}/${f}`)).join("\n");

// Other addresses this project answers to (Vercel, Domains). hangul.love itself is not touched.
const on = (host: string) => [{ type: "host" as const, value: host }];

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
      // 59seconds.kr opens at its own front door, with nothing after the name
      { source: "/59", has: on("59seconds.kr"), destination: "/", permanent: false },
      { source: "/59/ko", has: on("59seconds.kr"), destination: "/ko", permanent: false },
      { source: "/", has: on("onsul.ai"), destination: "/onsul", permanent: false },
      { source: "/:path*", has: on("onsul.kr"), destination: "https://onsul.ai/:path*", permanent: false },
      { source: "/:path*", has: on("hansul.ai"), destination: "https://www.wehome.me/svc/hansul", permanent: false },
      { source: "/pulche", destination: to, permanent: false },
      { source: "/en/59", destination: "/59", permanent: false },
      { source: "/hansul", destination: "/onsul", permanent: false },
    ];
  },
  async rewrites() {
    // Serve the standalone p5.js art pieces (copied into public/gallery)
    return {
      // 1234.net shows only its "coming soon" page
      beforeFiles: [
        { source: "/", has: on("59seconds.kr"), destination: "/59/index.html" },
        { source: "/ko", has: on("59seconds.kr"), destination: "/59/ko.html" },
        { source: "/:path*", has: on("1234.net"), destination: "/1234/index.html" }],
      afterFiles: [
        { source: "/gallery/:file", destination: "/gallery/:file" },
        // 59한글: self-contained pages, put there by scripts/put59.mjs
        { source: "/59", destination: "/59/index.html" },
        { source: "/59/ko", destination: "/59/ko.html" },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
