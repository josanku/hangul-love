"use client";

import { useEffect, useState } from "react";
import { ABOUTS, ABOUT_KO, type Proposal } from "@/lib/proposals";

/** Proposals from /propose, newest first. */
export default function Proposals({ adminKey }: { adminKey: string }) {
  const [data, setData] = useState<{ mail: boolean; list: Proposal[] } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch("/api/admin/proposals", { headers: { "x-admin-key": adminKey } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true));
  }, [adminKey]);

  const remove = async (id: string) => {
    if (!confirm("이 제안을 지울까요? 되돌릴 수 없습니다.")) return;
    const r = await fetch(`/api/admin/proposals?id=${id}`, { method: "DELETE", headers: { "x-admin-key": adminKey } });
    if (r.ok) setData((d) => d && { ...d, list: d.list.filter((p) => p.id !== id) });
    else alert("지우지 못했습니다.");
  };

  if (failed) return <p style={{ color: "var(--red)" }}>협력 제안을 불러오지 못했습니다.</p>;
  if (!data) return <p>협력 제안을 불러오는 중</p>;
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 800, margin: "8px 0 12px" }}>협력 제안 {data.list.length}건</h2>
      <p style={{ margin: "0 0 12px" }}>{ABOUTS.map((a) => `${ABOUT_KO[a]} ${data.list.filter((p) => p.about === a).length}`).join(" · ")}</p>
      <div style={{ display: "grid", gap: 10 }}>
        {data.list.map((p) => (
          <div key={p.id} className="card" style={{ padding: 14 }}>
            <strong>{ABOUT_KO[p.about]} · {p.name}{p.org && ` (${p.org})`}</strong>
            <div style={{ fontSize: "0.85rem", color: "var(--ink-soft)" }}><a href={`mailto:${p.email}`}>{p.email}</a> · {new Date(p.ts).toLocaleString()}{data.mail && !p.mailed && " · 메일이 가지 않음"}</div>
            <p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", margin: "8px 0" }}>{p.text}</p>
            <button type="button" onClick={() => remove(p.id)} className="btn btn-ghost" style={{ padding: "0.3em 0.7em", color: "var(--red)" }}>지우기</button>
          </div>
        ))}
      </div>
    </section>
  );
}
