"use client";

import { useCallback, useEffect, useState } from "react";

type Seen = { day: string; views?: number; likes?: number; comments?: number };
type Post = { id: string; place: string; title: string; url: string; day: string; fixed: boolean; history: Seen[] };
type Data = {
  names: Record<string, string>; days: string[]; tags: [string, number][]; youtube: "off" | "ok" | "failed"; posts: Post[];
  said: { title: string; url: string; who: string; text: string; ts: string }[];
  sources: { id: string; name: string; visit: number[]; make: number[]; share: number[] }[];
};

const cell = { padding: "8px 12px", textAlign: "right", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" } as const;
const left = { ...cell, textAlign: "left" } as const;
const line = { borderBottom: "1px solid var(--line)" } as const;
const field = { font: "inherit", padding: "0.35em 0.6em", borderRadius: 8, border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink)" } as const;
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const METRICS = [["views", "조회"], ["likes", "좋아요"], ["comments", "댓글"]] as const;

/** One post: the newest numbers, how much they grew, and boxes to write today's. */
function Row({ p, send, remove }: { p: Post; send: (b: object) => Promise<boolean>; remove: (id: string) => void }) {
  const [edit, setEdit] = useState(false);
  const last = p.history.at(-1), before = p.history.at(-2);
  return (
    <div style={{ ...line, padding: "12px", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <div style={{ flex: "1 1 240px", minWidth: 0 }}>
        <a href={p.url} target="_blank" rel="noopener" style={{ fontWeight: 700, overflowWrap: "anywhere" }}>{p.title}</a>
        <div style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>{p.place} · {p.day}{last && ` · 숫자는 ${last.day}에 본 것`}</div>
      </div>
      {edit ? (
        <form style={{ display: "flex", flexWrap: "wrap", gap: 8 }} onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget), b: Record<string, unknown> = { id: p.id };
          for (const [m] of METRICS) if (f.get(m)) b[m] = Number(f.get(m));
          if (await send(b)) setEdit(false);
        }}>
          {METRICS.map(([m, name]) => <label key={m}>{name} <input name={m} type="number" min={0} step={1} defaultValue={last?.[m]} style={{ ...field, width: 90 }} /></label>)}
          <button className="btn btn-primary" style={{ padding: "0.3em 0.9em" }}>저장</button>
          <button type="button" className="btn btn-ghost" style={{ padding: "0.3em 0.9em" }} onClick={() => setEdit(false)}>닫기</button>
        </form>
      ) : (
        <>
          {last ? METRICS.map(([m, name]) => last[m] !== undefined && (
            <span key={m}>{name} <strong>{last[m]!.toLocaleString()}</strong>{before?.[m] !== undefined && last[m]! !== before[m]! && <small style={{ color: "var(--ink-soft)" }}> ({last[m]! > before[m]! ? "+" : ""}{(last[m]! - before[m]!).toLocaleString()})</small>}</span>
          )) : <span style={{ color: "var(--ink-soft)" }}>아직 적은 숫자 없음</span>}
          <button type="button" className="btn btn-ghost" style={{ padding: "0.3em 0.9em" }} onClick={() => setEdit(true)}>숫자 적기</button>
          {!p.fixed && <button type="button" className="btn btn-ghost" style={{ padding: "0.3em 0.9em", color: "var(--red)", borderColor: "var(--red)" }} onClick={() => remove(p.id)}>목록에서 빼기</button>}
        </>
      )}
    </div>
  );
}

/** What our posts brought, on the operator page. */
export default function Promo({ adminKey }: { adminKey: string }) {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const load = useCallback(() => fetch("/api/admin/promo", { headers: { "x-admin-key": adminKey } })
    .then((r) => (r.ok ? r.json() : Promise.reject())).then(setData).catch(() => setFailed(true)), [adminKey]);
  useEffect(() => { load(); }, [load]);

  const send = async (body: object) => {
    const r = await fetch("/api/admin/promo", { method: "POST", headers: { "x-admin-key": adminKey, "content-type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
    if (!r?.ok) { alert("저장하지 못했습니다. 적은 내용을 확인해 주세요."); return false; }
    await load();
    return true;
  };
  const remove = async (id: string) => {
    if (!confirm("이 글을 목록에서 뺄까요? 올린 글은 그대로 있습니다.")) return;
    await fetch(`/api/admin/promo?id=${id}`, { method: "DELETE", headers: { "x-admin-key": adminKey } });
    load();
  };

  if (failed) return <p style={{ color: "var(--red)" }}>홍보 효과를 불러오지 못했습니다.</p>;
  if (!data) return <p>홍보 효과를 불러오는 중</p>;
  const rows = [...data.sources].sort((a, b) => sum(b.visit) - sum(a.visit));
  const perDay = data.days.map((_, i) => sum(rows.map((s) => s.visit[i]))), max = Math.max(1, ...perDay);

  return (
    <section style={{ marginBottom: 40 }}>
      <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 800, margin: "8px 0 12px" }}>홍보 효과</h2>

      <h3 style={{ fontWeight: 800, margin: "0 0 10px" }}>어디서 왔나</h3>
      {rows.length === 0 ? <p>아직 센 방문이 없습니다.</p> : <>
        <div className="card" style={{ padding: 4, marginBottom: 10, overflowX: "auto", transform: "none" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
            <thead><tr style={line}><th style={left}>온 곳</th><th style={cell}>오늘</th><th style={cell}>7일</th><th style={cell}>30일</th><th style={cell}>글자 만들기</th><th style={cell}>저장과 공유</th></tr></thead>
            <tbody>{rows.map((s) => (
              <tr key={s.id} style={line}>
                <td style={left}>{s.name}</td><td style={cell}>{s.visit.at(-1)!.toLocaleString()}</td><td style={cell}>{sum(s.visit.slice(-7)).toLocaleString()}</td>
                <td style={{ ...cell, fontWeight: 700 }}>{sum(s.visit).toLocaleString()}</td><td style={cell}>{sum(s.make).toLocaleString()}</td><td style={cell}>{sum(s.share).toLocaleString()}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <div className="card" style={{ padding: 16, marginBottom: 10, transform: "none" }}>
          <div style={{ fontSize: "0.85rem", color: "var(--ink-soft)", marginBottom: 6 }}>하루 방문, 최근 30일. 가장 많은 날 {Math.max(...perDay).toLocaleString()}</div>
          <div role="img" aria-label={`최근 30일 방문 합계 ${sum(perDay)}`} style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 110, borderBottom: "1px solid var(--line)" }}>
            {perDay.map((v, i) => <div key={data.days[i]} title={`${data.days[i]}: ${v}`} style={{ flex: 1, height: v ? `${Math.max(3, (v / max) * 100)}%` : 0, background: "var(--accent)", borderRadius: "3px 3px 0 0" }} />)}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--ink-soft)", marginTop: 6 }}><span>{data.days[0].slice(5)}</span><span>{data.days.at(-1)!.slice(5)}</span></div>
        </div>
      </>}
      <p style={{ color: "var(--ink-soft)", fontSize: "0.88rem", margin: "0 0 20px" }}>한글.love 전체의 방문입니다. 만들기와 공유는 30일 합계입니다. 앱이 온 곳을 알려 주지 않으면 &lsquo;모름&rsquo;으로 셉니다. 링크 끝에 <code>?from=x-newyear</code>처럼 붙이면 어느 글에서 왔는지까지 셉니다.</p>

      {data.tags.length > 0 && <>
        <h3 style={{ fontWeight: 800, margin: "0 0 10px" }}>꼬리표를 붙인 링크 <small style={{ fontWeight: 400, color: "var(--ink-soft)" }}>전체 기간</small></h3>
        <div className="card" style={{ padding: 4, marginBottom: 20, overflowX: "auto", transform: "none" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}><tbody>
            {data.tags.map(([t, v]) => <tr key={t} style={line}><td style={left}>{t}</td><td style={{ ...cell, fontWeight: 700 }}>{v.toLocaleString()}</td></tr>)}
          </tbody></table>
        </div>
      </>}

      <h3 style={{ fontWeight: 800, margin: "0 0 10px" }}>올린 글과 영상</h3>
      <div className="card" style={{ padding: 4, marginBottom: 10, transform: "none" }}>
        {data.posts.map((p) => <Row key={p.id} p={p} send={send} remove={remove} />)}
        <form style={{ padding: 12, display: "flex", flexWrap: "wrap", gap: 8 }} onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget, f = new FormData(form);
          if (await send({ add: { src: f.get("src"), title: f.get("title"), url: f.get("url") } })) form.reset();
        }}>
          <select name="src" aria-label="올린 곳" style={field}>{Object.entries(data.names).filter(([id]) => !["direct", "short", "search", "ai"].includes(id)).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select>
          <input name="title" required maxLength={120} placeholder="제목" aria-label="제목" style={{ ...field, flex: "1 1 160px" }} />
          <input name="url" required type="url" pattern="https://.*" maxLength={500} placeholder="https://" aria-label="주소" style={{ ...field, flex: "2 1 200px" }} />
          <button className="btn btn-primary" style={{ padding: "0.35em 1em" }}>더하기</button>
        </form>
      </div>
      <p style={{ color: "var(--ink-soft)", fontSize: "0.88rem", margin: 0 }}>
        {data.youtube === "ok" ? "유튜브 숫자는 이 화면을 열 때 저절로 들어옵니다." : data.youtube === "off" ? "유튜브 숫자를 저절로 받으려면 Vercel에 YOUTUBE_API_KEY를 넣어야 합니다." : "유튜브 숫자를 받지 못했습니다. YOUTUBE_API_KEY를 확인해 주세요."} 다른 곳은 각 앱에서 본 숫자를 적어 두면 늘어난 만큼이 함께 나옵니다.
      </p>

      {data.said.length > 0 && <>
        <h3 style={{ fontWeight: 800, margin: "20px 0 10px" }}>영상에 달린 댓글</h3>
        <div className="card" style={{ padding: 4, maxHeight: 480, overflow: "auto", transform: "none" }}>
          {data.said.map((c, i) => (
            <div key={i} style={{ ...line, padding: 12, overflowWrap: "anywhere" }}>
              <div style={{ whiteSpace: "pre-wrap" }}>{c.text}</div>
              <div style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>{c.who} · {new Date(c.ts).toLocaleString("ko-KR")} · <a href={c.url} target="_blank" rel="noopener">{c.title}</a></div>
            </div>
          ))}
        </div>
      </>}
    </section>
  );
}
