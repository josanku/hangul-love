"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import LikeButton from "@/components/LikeButton";
import { useLang } from "@/lib/i18n";
import type { PostView } from "@/lib/totlliz";
import { isExample, postPath } from "./paths";
import SharePost from "./SharePost";
import { pill } from "./ui";

/** Letters people posted: the newest, or the most liked first. */
export default function Gallery({ limit }: { limit?: number }) {
  const { tt } = useLang();
  const t = tt;
  const [posts, setPosts] = useState<PostView[]>([]);
  const [sort, setSort] = useState<"new" | "likes">("new");
  const [next, setNext] = useState<number | null>(0);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  const load = useCallback(async (from: number) => {
    try {
      const r = await fetch(`/api/totlliz/posts?from=${from}&sort=${sort}`);
      if (!r.ok) throw new Error();
      const d = (await r.json()) as { posts: PostView[]; next: number | null };
      if (sort === "new") d.posts.sort((a, b) => Number(isExample(a.id)) - Number(isExample(b.id)));
      setPosts((old) => { const had = from ? old : []; return [...had, ...d.posts.filter((p) => !had.some((h) => h.id === p.id))]; });
      setNext(d.posts.length < 12 ? null : d.next);
      setState("ready");
    } catch {
      setState("failed");
    }
  }, [sort]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(0);
  }, [load]);

  const shown = limit ? posts.slice(0, limit) : posts;

  return (
    <div>
      {!limit && posts.length > 1 && (
        <div role="group" aria-label={t("차례", "Order")} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {([["new", t("새로 올린 것", "Newest")], ["likes", t("좋아요 많은 것", "Most liked")]] as const).map(([k, name]) => (
            <button key={k} type="button" aria-pressed={sort === k} className={`btn ${sort === k ? "btn-primary" : "btn-ghost"}`} style={pill} onClick={() => setSort(k)}>{name}</button>
          ))}
        </div>
      )}
      {shown.length > 0 && (
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(min(360px, 100%), 1fr))" }}>
          {shown.map((p, i) => (
            <li key={p.id} className="card" style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <Link href={postPath(p.id)} style={{ textDecoration: "none", color: "inherit", display: "block", flex: 1 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${postPath(p.id)}/image.jpg`} alt={p.text} width={1200} height={630} loading="lazy" style={{ width: "100%", height: "auto", display: "block", background: "#fff" }} />
                {sort === "likes" && !limit && p.likes > 0 && <b style={{ position: "absolute", top: 10, insetInlineStart: 10, minWidth: 34, height: 34, padding: "0 8px", display: "grid", placeItems: "center", borderRadius: 17, background: "var(--red)", color: "#fff" }}>{i + 1}</b>}
                {isExample(p.id) && <span style={{ position: "absolute", top: 10, insetInlineEnd: 10, padding: "2px 10px", borderRadius: 12, background: "var(--ink)", color: "var(--paper)", fontSize: "0.82rem" }}>{t("보기", "Example")}</span>}
                <div style={{ padding: "12px 16px 0" }}>
                  <div style={{ fontWeight: 700, fontSize: "1.05rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.note || p.text.replace(/\s+/g, " ")}</div>
                  <div style={{ color: "var(--ink-soft)", fontSize: "0.88rem", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name} · {t("의견", "Comments")} {p.comments}</div>
                </div>
              </Link>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, padding: "12px 16px 16px", fontSize: "0.92rem" }}>
                <LikeButton path={postPath(p.id)} count={p.likes} />
                <SharePost path={postPath(p.id)} text={p.text} />
                <a href={`/totlliz#s=${p.s}`} className="btn btn-ghost" style={{ padding: "0.45em 1em" }} onClick={() => navigator.sendBeacon?.("/api/totlliz/event", JSON.stringify({ e: "remix", src: sessionStorage.getItem("hl.src") }))}>{t("이어서 만들기", "Remix this")}</a>
              </div>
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
