"use client";

import { useCallback, useEffect, useState } from "react";

type Row = { k: string; name: string; ms: number; lang: string; day: string };
const BOARDS = [["sec", "59초 기록"], ["min", "59분 도전"]] as const;
const show = (ms: number, b: string) => (b === "sec" ? `${(ms / 1000).toFixed(1)}초` : `${Math.floor(ms / 60000)}분 ${Math.floor((ms % 60000) / 1000)}초`);

/** Both rankings of 59한글, to take away a rude name or a time nobody could have made. */
export default function Ranks59({ adminKey }: { adminKey: string }) {
  const [rows, setRows] = useState<Record<string, Row[]>>({});
  const load = useCallback(() => {
    for (const [b] of BOARDS) fetch(`/api/59/rank?board=${b}`, { headers: { "x-admin-key": adminKey } }).then((r) => r.json()).then((d) => setRows((a) => ({ ...a, [b]: d.top ?? [] }))).catch(() => {});
  }, [adminKey]);
  useEffect(load, [load]);
  const remove = async (b: string, r: Row) => {
    if (!confirm(`'${r.name}'의 기록을 지울까요? 되돌릴 수 없습니다.`)) return;
    await fetch(`/api/59/rank?board=${b}&k=${r.k}`, { method: "DELETE", headers: { "x-admin-key": adminKey } });
    load();
  };
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 800, margin: "8px 0 4px" }}>59한글 순위</h2>
      {BOARDS.map(([b, t]) => (
        <details key={b} className="card" style={{ padding: 14, marginBottom: 10 }}>
          <summary style={{ cursor: "pointer" }}><strong>{t}</strong> {rows[b]?.length ?? 0}명</summary>
          {rows[b]?.map((r, i) => (
            <div key={r.k} style={{ display: "flex", gap: 10, alignItems: "baseline", borderTop: "1px solid var(--line)", padding: "6px 0" }}>
              <span style={{ flex: 1 }}>{i + 1}. {r.name} {show(r.ms, b)} <span style={{ color: "var(--ink-soft)", fontSize: "0.85rem" }}>{r.lang} · {r.day}</span></span>
              <button type="button" onClick={() => remove(b, r)} className="btn btn-ghost" style={{ padding: "0.2em 0.6em", color: "var(--red)" }}>지우기</button>
            </div>
          ))}
        </details>
      ))}
    </section>
  );
}
