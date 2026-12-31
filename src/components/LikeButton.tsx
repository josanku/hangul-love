"use client";

import { useCallback, useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

/** Likes are counted per path; one like per browser. */
export default function LikeButton({ path }: { path: string }) {
  const { lang } = useLang();
  const [likes, setLikes] = useState<number | null>(null);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLiked(localStorage.getItem(`hl.like.${path}`) === "1");
    fetch(`/api/like?path=${encodeURIComponent(path)}`)
      .then((r) => r.json())
      .then((d) => setLikes(d.count ?? 0))
      .catch(() => setLikes(0));
  }, [path]);

  const like = useCallback(async () => {
    if (liked) return;
    setLiked(true);
    setLikes((n) => (n ?? 0) + 1);
    try { localStorage.setItem(`hl.like.${path}`, "1"); } catch {}
    try {
      const r = await fetch(`/api/like?path=${encodeURIComponent(path)}`, { method: "POST" });
      const d = await r.json();
      if (typeof d.count === "number") setLikes(d.count);
    } catch {}
  }, [liked, path]);

  return (
    <button onClick={like} className="btn btn-ghost" aria-pressed={liked}
      style={{ padding: "0.45em 1em", borderColor: liked ? "var(--red)" : "var(--line)", color: liked ? "var(--red)" : "var(--ink)" }}>
      {liked ? "♥" : "♡"} {lang === "ko" ? "좋아요" : "Like"}{likes !== null ? ` ${likes}` : ""}
    </button>
  );
}
