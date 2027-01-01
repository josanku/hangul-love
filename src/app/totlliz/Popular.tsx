"use client";

import { useEffect, useState } from "react";
import { LANGS, useLang } from "@/lib/i18n";
import { meaningOf } from "./meaning";
import { h2 } from "./ui";
import { useMeans } from "./useMeans";

const pack = (text: string) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify({ text })))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

/** Words people saved, shared or copied most, by page language. Too few to rank: it says so, or with `quiet` shows nothing. */
export default function Popular({ quiet }: { quiet?: boolean }) {
  const { tt } = useLang();
  const means = useMeans();
  const [where, setWhere] = useState("all");
  const [words, setWords] = useState<string[] | null>(null);

  useEffect(() => {
    let live = true;
    fetch(`/api/totlliz/popular?lang=${where}`).then((r) => r.json()).then((d) => live && setWords(d.words ?? []), () => live && setWords([]));
    return () => { live = false; };
  }, [where]);

  if (words === null || (quiet && where === "all" && words.length < 3)) return null;
  return (
    <section aria-labelledby="popular" style={{ marginTop: 40 }}>
      <h2 id="popular" style={h2}>{tt("많이 쓴 말", "Words people write most")}</h2>
      <p style={{ margin: "0 0 12px", color: "var(--ink-soft)", wordBreak: "keep-all" }}>{tt("요즘 두 달 동안 여러 사람이 저장하거나 공유한 말입니다. 누가 썼는지는 남기지 않습니다.", "Words that several people saved or shared in the last two months. We keep no record of who wrote them.")}</p>
      <select value={where} onChange={(e) => setWhere(e.target.value)} className="btn btn-ghost" aria-label={tt("화면 언어", "Page language")} style={{ marginBottom: 14, background: "var(--paper)", color: "var(--ink)" }}>
        <option value="all">{tt("모든 언어", "All languages")}</option>
        {LANGS.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
      </select>
      {words.length < 3 ? (
        <p style={{ margin: 0, wordBreak: "keep-all" }}>{tt("아직 모으는 중입니다. 여러 사람이 같은 말을 쓰면 여기에 차례가 나옵니다.", "Still collecting. The list appears once several people have written the same words.")}</p>
      ) : (
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0 28px", gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))" }}>
          {words.map((w, i) => (
            <li key={w} style={{ borderBottom: "1px solid var(--line)" }}>
              <a href={`/totlliz#s=${pack(w)}`} style={{ display: "flex", gap: 14, alignItems: "baseline", padding: "10px 0", textDecoration: "none", color: "inherit" }}>
                <b style={{ minWidth: "1.6em", color: i < 3 ? "var(--red)" : "var(--ink-soft)" }}>{i + 1}</b>
                <span><strong lang="ko">{w}</strong>{meaningOf(w) && <span style={{ color: "var(--ink-soft)", marginInlineStart: 10 }}>{means(meaningOf(w))}</span>}</span>
              </a>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
