"use client";

import { useEffect, useState } from "react";
import { FILMS } from "@/lib/films";
import { BOOK_FILMS } from "@/lib/bookFilms";
import { filmId, TAG, TAGS, type FilmReport } from "@/lib/filmTalk";

const NAMES: Record<string, string> = {
  birth: "한글이 자라나는 차례", fast: "1편 한글의 짜임", read: "2편 읽기 연습", along: "3편 따라 읽기", street: "4편 거리에서 한글 찾기", words59: "낱말 쉰아홉", arirang: "아리랑 · 긴 판", "arirang-short": "아리랑 · 짧은 판", "song-treasure-nallina": "노래 속 한글 · 트레저 난리나", "song-cortis-redred": "노래 속 한글 · 코르티스 REDRED", "drama-parasite": "영화 말 · 기생충", "drama-agentkim": "드라마 말 · 김부장", "drama-tantara": "드라마 말 · 천천히 강렬하게", shapes: "천천히 보기", vowels59: "홀소리의 짝", miso59: "미소 읽기",
  ...Object.fromEntries(Object.values(BOOK_FILMS).flat().map((f) => [f.key, `책 · ${f.title[0]}`])),
};
function nameOf(film: string) {
  const t = FILMS.find((f) => filmId(`/totlliz/film/${f.file}`) === film);
  if (t) return `토틀리즈 · ${t.title[0].replace(" (세로)", "")}`;
  const [, k, l] = /([^/]+?)(?:[-_](ko|en))?$/.exec(film)!;
  return `${NAMES[k] ?? k}${l ? (l === "ko" ? " (한국어판)" : " (영어판)") : ""}`;
}
// One or two voices are not yet a reason to change a film.
const ENOUGH = 5, SHARE = 0.3;

/** What people said under each film, and what to change first. */
export default function FilmTalks({ adminKey }: { adminKey: string }) {
  const [list, setList] = useState<FilmReport[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/admin/film", { headers: { "x-admin-key": adminKey } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setList(d.list))
      .catch(() => setFailed(true));
  }, [adminKey]);

  const remove = async (id: string) => {
    if (!confirm("이 의견을 지울까요? 되돌릴 수 없습니다.")) return;
    const r = await fetch(`/api/admin/film?id=${id}`, { method: "DELETE", headers: { "x-admin-key": adminKey } });
    if (r.ok) setList((a) => a && a.map((f) => ({ ...f, notes: f.notes.filter((n) => n.id !== id) })));
    else alert("지우지 못했습니다.");
  };

  if (failed) return <p style={{ color: "var(--red)" }}>영상 의견을 불러오지 못했습니다.</p>;
  if (!list) return <p>영상 의견을 불러오는 중</p>;
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 800, margin: "8px 0 4px" }}>영상 의견 {list.reduce((n, f) => n + f.sent, 0)}건</h2>
      <p style={{ margin: "0 0 12px", color: "var(--ink-soft)" }}>의견이 많은 영상부터 보입니다. 의견이 다섯 건 이상이고 그 가운데 열에 셋이 같은 말이면 고칠 것을 알려 줍니다.</p>
      <div style={{ display: "grid", gap: 10 }}>
        {list.map((f) => {
          const fixes = f.sent >= ENOUGH ? TAGS.filter((t) => TAG[t].fix && (f.tags[t] ?? 0) / f.sent >= SHARE) : [];
          return (
            <div key={f.film} className="card" style={{ padding: 14 }}>
              <strong>{nameOf(f.film)}</strong> <span style={{ color: "var(--ink-soft)" }}>♥ {f.likes} · 의견 {f.sent}</span>
              <div style={{ margin: "4px 0" }}>{TAGS.filter((t) => f.tags[t]).sort((a, b) => f.tags[b]! - f.tags[a]!).map((t) => `${TAG[t].say[0]} ${f.tags[t]}`).join(" · ")}</div>
              {fixes.map((t) => <p key={t} style={{ margin: "4px 0", fontWeight: 700, color: "var(--red)" }}>{TAG[t].fix}</p>)}
              {f.notes.length > 0 && (
                <details open={f.notes.length < 6}>
                  <summary style={{ cursor: "pointer" }}>한 줄 의견 {f.notes.length}</summary>
                  {f.notes.map((n) => (
                    <div key={n.id} style={{ display: "flex", gap: 10, alignItems: "baseline", borderTop: "1px solid var(--line)", padding: "6px 0" }}>
                      <span style={{ flex: 1, minWidth: 0, overflowWrap: "anywhere" }}>{n.text} <span style={{ color: "var(--ink-soft)", fontSize: "0.85rem" }}>{[n.tags.map((t) => TAG[t].say[0]).join(", "), n.lang, new Date(n.ts).toLocaleString()].filter(Boolean).join(" · ")}</span></span>
                      <button type="button" onClick={() => remove(n.id)} className="btn btn-ghost" style={{ padding: "0.2em 0.6em", color: "var(--red)" }}>지우기</button>
                    </div>
                  ))}
                </details>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
