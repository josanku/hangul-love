"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { plain } from "@/lib/enPath";

const get = (k: string) => { try { return sessionStorage.getItem(k); } catch { return null; } };
const set = (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} };

export default function TrackView() {
  const pathname = plain(usePathname() ?? "");
  useEffect(() => {
    if (!pathname) return;
    // Fire-and-forget; ignore errors and admin path.
    if (pathname.startsWith("/admin")) return;
    // The first page of a visit also says where the visitor came from (the site only, never the full address).
    const first = !get("hl.src");
    if (first) set("hl.src", "direct"); // so a second page opened right away is not a second visit
    const ref = get("hl.ref") || document.referrer;
    fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(first
        ? { path: pathname, first, ref: ref.split("/").slice(0, 3).join("/"), from: new URLSearchParams(location.search).get("from") }
        : { path: pathname }),
      keepalive: true,
    }).then((r) => r.json()).then((d) => { if (first && d?.src) set("hl.src", d.src); }).catch(() => {});
  }, [pathname]);
  return null;
}
