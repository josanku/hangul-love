"use client";

import { useEffect, useState } from "react";
import { IDEAS, TAGS59, type Talk59 as Note } from "@/lib/talk59";

/** What people of 59 Seconds want next, and what they wrote. */
export default function Talk59({ adminKey }: { adminKey: string }) {
  const [d, setD] = useState<{ votes: Record<string, number>; notes: Note[] }>({ votes: {}, notes: [] });
  useEffect(() => {
    fetch("/api/59/talk", { headers: { "x-admin-key": adminKey } }).then((r) => r.json()).then((x) => setD({ votes: x.votes ?? {}, notes: x.notes ?? [] })).catch(() => {});
  }, [adminKey]);
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 800, margin: "8px 0 4px" }}>59 Seconds 의견</h2>
      <p style={{ margin: "0 0 10px" }}>{Object.entries(IDEAS).sort((a, b) => (d.votes[b[0]] ?? 0) - (d.votes[a[0]] ?? 0)).map(([k, t]) => `${t} ${d.votes[k] ?? 0}`).join(" · ")}</p>
      <details className="card" style={{ padding: 14 }}>
        <summary style={{ cursor: "pointer" }}><strong>보낸 말</strong> {d.notes.length}개</summary>
        {d.notes.map((n) => (
          <div key={n.id} style={{ borderTop: "1px solid var(--line)", padding: "6px 0" }}>
            {n.tags.map((t) => TAGS59[t] ?? t).join(", ")}{n.tags.length > 0 && n.text && " · "}{n.text}
            <div style={{ color: "var(--ink-soft)", fontSize: "0.85rem" }}>{n.at} · {n.lang} · {n.ts.slice(0, 16).replace("T", " ")}</div>
          </div>
        ))}
      </details>
    </section>
  );
}
