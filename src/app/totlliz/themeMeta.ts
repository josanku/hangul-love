import type { Metadata } from "next";
import type { Theme } from "./themes";

export function themeMeta(id: Theme | "newyear/pictures" | "gallery" | "samples" | "scripts", name: string, description: string): Metadata {
  const title = `${name} · 토틀리즈 한글`, url = `/totlliz/${id}`, image = `/totlliz/og-${id.replace("/", "-")}.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}
