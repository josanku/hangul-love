"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import type { PostView } from "@/lib/totlliz";

/** Letters people posted, newest first. */
export default function Gallery({ limit }: { limit?: number }) {
  const { lang } = useLang();
  const t = (ko: string, en: string) => (lang === "ko" ? ko : en);
  const [posts, setPosts] = useState<PostView[]>([]);
  const [next, setNext] = useState<number | null>(0);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  const load = useCallback(async (from: number) => {
    try {
      const r = await fetch(`/api/totlliz/posts?from=${from}`);
      if (!r.ok) throw new Error();
      const d = (await r.json()) as { posts: PostView[]; next: number | null };
      setPosts((had) => [...had, ...d.posts.filter((p) => !had.some((h) => h.id === p.id))]);
      setNext(d.posts.length < 12 ? null : d.next);
      setState("ready");
    } catch {
      setState("failed");
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(0);
  }, [load]);

  const shown = limit ? posts.slice(0, limit) : posts;

  return (
    <div>
      {shown.length > 0 && (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(min(260px, 100%), 1fr))" }}>
          {shown.map((p) => (
            <li key={p.id} className="card" style={{ overflow: "hidden" }}>
              <Link href={`/totlliz/p/${p.id}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/totlliz/p/${p.id}/image.jpg`} alt={p.text} width={1200} height={630} loading="lazy" style={{ width: "100%", height: "auto", display: "block", background: "#fff" }} />
                <div style={{ padding: "10px 14px 12px" }}>
                  <div style={{ fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.note || p.text.replace(/\s+/g, " ")}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10, color: "var(--ink-soft)", fontSize: "0.88rem", marginTop: 2 }}>
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
                    <span style={{ whiteSpace: "nowrap" }}>♥ {p.likes} · {t("의견", "Comments")} {p.comments}</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {state === "ready" && !posts.length && (
        <p style={{ color: "var(--ink-soft)" }}>{t("아직 올린 글자가 없습니다. 첫 글자를 올려 보세요.", "Nothing here yet. Post the first one.")}</p>
      )}
      {state === "failed" && <p style={{ color: "var(--ink-soft)" }}>{t("불러오지 못했습니다. 잠시 뒤 새로고침해 주세요.", "Could not load. Please refresh in a moment.")}</p>}
      <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
        {limit
          ? posts.length > limit && <Link href="/totlliz/gallery" className="btn btn-ghost">{t("모두 보기", "See all")}</Link>
          : next !== null && state === "ready" && <button className="btn btn-ghost" onClick={() => load(next)}>{t("더 보기", "More")}</button>}
      </div>
    </div>
  );
}
