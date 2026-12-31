"use client";

import { useEffect, useState } from "react";
import type { PostView } from "@/lib/totlliz";

type Data = {
  days: string[];
  events: { id: string; label: string; total: number; days: number[] }[];
  posts: (PostView & { reports: number })[];
};

const cell = { padding: "8px 12px", textAlign: "right", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as const;
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

/** TOTL LIZ usage and posts on the operator page. */
export default function TotllizStats({ adminKey }: { adminKey: string }) {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [pick, setPick] = useState("visitor");

  useEffect(() => {
    fetch("/api/admin/totlliz", { headers: { "x-admin-key": adminKey } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true));
  }, [adminKey]);

  const remove = async (id: string) => {
    if (!confirm("올린 글자와 의견을 지울까요? 되돌릴 수 없습니다.")) return;
    const r = await fetch(`/api/totlliz/posts?id=${id}`, { method: "DELETE", headers: { "x-admin-key": adminKey } });
    if (r.ok) setData((d) => d && { ...d, posts: d.posts.filter((p) => p.id !== id) });
    else alert("지우지 못했습니다.");
  };

  if (failed) return <p style={{ color: "var(--red)" }}>토틀리즈 통계를 불러오지 못했습니다.</p>;
  if (!data) return <p>토틀리즈 통계를 불러오는 중</p>;
  const now = data.events.find((e) => e.id === pick) ?? data.events[0];
  const max = Math.max(1, ...now.days);

  return (
    <section style={{ marginBottom: 40 }}>
      <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 800, margin: "8px 0 12px" }}>토틀리즈 한글 이용</h2>
      <div className="card" style={{ padding: 4, marginBottom: 16, overflowX: "auto", transform: "none" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead><tr style={{ borderBottom: "1px solid var(--line)" }}>
            <th style={{ ...cell, textAlign: "left" }}>한 일</th><th style={cell}>오늘</th><th style={cell}>7일</th><th style={cell}>30일</th><th style={cell}>전체</th>
          </tr></thead>
          <tbody>
            {data.events.map((e) => (
              <tr key={e.id} style={{ borderBottom: "1px solid var(--line)" }}>
                <td style={{ ...cell, textAlign: "left" }}>
                  <button onClick={() => setPick(e.id)} aria-pressed={e.id === now.id} style={{ background: "none", border: "none", padding: 0, font: "inherit", color: "inherit", cursor: "pointer", fontWeight: e.id === now.id ? 800 : 400, textDecoration: "underline" }}>{e.label}</button>
                </td>
                <td style={cell}>{e.days[29].toLocaleString()}</td><td style={cell}>{sum(e.days.slice(-7)).toLocaleString()}</td>
                <td style={cell}>{sum(e.days).toLocaleString()}</td><td style={{ ...cell, fontWeight: 700 }}>{e.total.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ color: "var(--ink-soft)", fontSize: "0.88rem", margin: "0 0 20px" }}>방문자는 브라우저마다 하루 한 번 셉니다. 날짜는 한국 시간입니다.</p>

      <h3 style={{ fontWeight: 800, margin: "0 0 10px" }}>{now.label}, 최근 30일</h3>
      <div className="card" style={{ padding: 16, marginBottom: 28, transform: "none" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--ink-soft)", marginBottom: 6 }}><span>가장 많은 날 {Math.max(...now.days).toLocaleString()}</span></div>
        <div role="img" aria-label={`${now.label} 최근 30일 합계 ${sum(now.days)}`} style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 130, borderBottom: "1px solid var(--line)" }}>
          {now.days.map((v, i) => (
            <div key={data.days[i]} title={`${data.days[i]}: ${v}`} style={{ flex: 1, height: v ? `${Math.max(3, (v / max) * 100)}%` : 0, background: "var(--accent)", borderRadius: "3px 3px 0 0" }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--ink-soft)", marginTop: 6 }}><span>{data.days[0].slice(5)}</span><span>{data.days[29].slice(5)}</span></div>
      </div>

      <h3 style={{ fontWeight: 800, margin: "0 0 10px" }}>올린 글자 (최근 100개까지)</h3>
      {data.posts.length === 0 && <p style={{ color: "var(--ink-soft)" }}>올린 글자가 없습니다.</p>}
      <div style={{ display: "grid", gap: 10 }}>
        {data.posts.map((p) => (
          <div key={p.id} className="card" style={{ padding: 12, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", transform: "none" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/totlliz/p/${p.id}/image.jpg`} alt="" width={160} height={84} loading="lazy" style={{ borderRadius: 8, background: "#fff" }} />
            <div style={{ flex: "1 1 200px", minWidth: 0 }}>
              <a href={`/totlliz/p/${p.id}`} target="_blank" rel="noopener" style={{ fontWeight: 700, overflowWrap: "anywhere" }}>{p.note || p.text.replace(/\s+/g, " ")}</a>
              <div style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>{p.name} · {new Date(p.ts).toLocaleString("ko-KR")}</div>
              <div style={{ fontSize: "0.88rem" }}>조회 {p.views} · 좋아요 {p.likes} · 의견 {p.comments}{p.reports > 0 && <strong style={{ color: "var(--red)" }}> · 신고 {p.reports}</strong>}</div>
            </div>
            <button onClick={() => remove(p.id)} className="btn btn-ghost" style={{ color: "var(--red)", borderColor: "var(--red)", padding: "0.4em 0.9em" }}>지우기</button>
          </div>
        ))}
      </div>
    </section>
  );
}
