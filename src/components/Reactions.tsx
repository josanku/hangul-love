"use client";

import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";
import LikeButton from "./LikeButton";

export default function Reactions({ title }: { title?: string }) {
  const pathname = usePathname() || "/";
  const { lang } = useLang();
  const [copied, setCopied] = useState(false);

  const t = (ko: string, en: string) => (lang === "ko" ? ko : en);

  const share = useCallback(async () => {
    const url = typeof window !== "undefined" ? window.location.href : "https://hangul.love";
    const shareData = { title: title || "Hangul Love · 한글.love", text: t("한글을 읽고 배우고 즐기다", "Read, learn & enjoy Hangul"), url };
    if (typeof navigator !== "undefined" && navigator.share) {
      try { await navigator.share(shareData); return; } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  }, [title, lang]);

  const enc = (s: string) => encodeURIComponent(s);
  const url = typeof window !== "undefined" ? window.location.href : "https://hangul.love";

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      <LikeButton path={pathname} />

      <button onClick={share} className="btn btn-ghost" style={{ padding: "0.45em 1em" }}>
        {copied ? t("링크 복사됨 ✓", "Link copied ✓") : `↗ ${t("공유", "Share")}`}
      </button>

      <a href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title || "Hangul Love")}`}
        target="_blank" rel="noopener" className="btn btn-ghost" style={{ padding: "0.45em 0.8em" }} aria-label="Share on X">𝕏</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}
        target="_blank" rel="noopener" className="btn btn-ghost" style={{ padding: "0.45em 0.8em" }} aria-label="Share on Facebook">f</a>
    </div>
  );
}
