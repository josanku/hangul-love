"use client";

import { useEffect, useState } from "react";
import { LANGS } from "@/lib/i18n";

type Data = { month: string; kinds: number; total: number; top: [string, number][]; looks: Record<string, [string, number][]>; last: { text: string; ts: string }[] };
const NAMES: Record<string, { title: string; of: string[] | Record<string, string> }> = {
  font: { title: "영문 글꼴", of: {} },
  col: { title: "색", of: ["하초빨 (한글 뿌리)", "하초빨 (영문 꼴)", "사진 색(예시)", "단일색", "첫가끝 하초빨", "첫가끝 하초빨 섞기", "한국 전통색", "단청색", "서울색", "여의도색", "BTS색", "블랙핑크색", "캔디색", "아쿠아", "자두·와사비", "시원한 파랑", "바랜 파스텔", "네온 밤", "노을", "딸기우유", "말차", "민트초코", "자두와 석류", "레트로", "로열 퍼플", "검정과 금색"] },
  oh: { title: "동그라미 ㅇ", of: ["O", "미소", "하트", "꽃 하나", "전체 섞기", "꽃 여러 개", "태양", "태극"] },
  tri: { title: "세모 ㅅ", of: ["그림 없음", "텐트", "트리", "고깔모자", "수박", "피자", "눈 덮인 산", "세모 섞기", "기도하는 손"] },
  sq: { title: "네모 ㅁ", of: ["그림 없음", "선물", "편지", "케이크", "식빵", "주사위", "텔레비전", "네모 섞기", "달러 지폐", "금고"] },
  lang: { title: "화면 언어", of: Object.fromEntries(LANGS) },
};

const Bars = ({ rows }: { rows: [string, number][] }) => (
  <div style={{ display: "grid", gap: 6 }}>
    {rows.map(([name, v]) => (
      <div key={name} style={{ position: "relative", padding: "4px 8px", overflowWrap: "anywhere" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, width: `${(v / rows[0][1]) * 100}%`, background: "var(--accent)", opacity: 0.16, borderRadius: 6 }} />
        <div style={{ position: "relative", display: "flex", justifyContent: "space-between", gap: 12 }}><span>{name}</span><strong>{v.toLocaleString()}</strong></div>
      </div>
    ))}
  </div>
);

/** What visitors wrote with the tool. */
export default function Wrote({ adminKey }: { adminKey: string }) {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [month, setMonth] = useState("");
  const [full, setFull] = useState(false);
  useEffect(() => {
    fetch(`/api/admin/wrote?month=${month}`, { headers: { "x-admin-key": adminKey } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setFailed(true));
  }, [adminKey, month]);
  if (failed) return <p style={{ color: "var(--red)" }}>쓴 글 통계를 불러오지 못했습니다.</p>;
  if (!data) return <p>쓴 글 통계를 불러오는 중</p>;
  const box = { padding: 16, transform: "none" } as const;
  return (
    <section style={{ marginBottom: 40 }}>
      <h2 className="serif" style={{ fontSize: "1.5rem", fontWeight: 800, margin: "8px 0 6px" }}>사람들이 쓴 글</h2>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <label>달 <input type="month" min="2027-01" value={data.month} onChange={(e) => e.target.value && setMonth(e.target.value)} style={{ font: "inherit", padding: "0.3em 0.6em" }} /></label>
        <span>모두 {data.total.toLocaleString()}번, 서로 다른 글 {data.kinds.toLocaleString()}가지</span>
      </div>
      <p style={{ color: "var(--ink-soft)", fontSize: "0.9rem", margin: "0 0 14px" }}>저장, 공유, 복사, 올리기를 누른 글만 이름 없이 셉니다. 전화번호나 메일 주소가 든 글은 남기지 않습니다.</p>
      <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" }}>
        <div className="card" style={box}>
          <h3 style={{ margin: "0 0 10px", fontWeight: 800 }}>많이 쓴 글</h3>
          {data.top.length ? <Bars rows={full ? data.top : data.top.slice(0, 15)} /> : <p>아직 없습니다.</p>}
          {data.top.length > 15 && <button type="button" className="btn btn-ghost" style={{ marginTop: 10, padding: "0.3em 0.9em" }} onClick={() => setFull(!full)}>{full ? "15개만 보기" : `${data.top.length}개 모두 보기`}</button>}
        </div>
        <div className="card" style={{ ...box, maxHeight: 620, overflow: "auto" }}>
          <h3 style={{ margin: "0 0 10px", fontWeight: 800 }}>방금 쓴 글</h3>
          {data.last.map((w, i) => <div key={i} style={{ padding: "4px 0", borderBottom: "1px solid var(--line)", overflowWrap: "anywhere" }}>{w.text} <small style={{ color: "var(--ink-soft)" }}>{new Date(w.ts).toLocaleString("ko-KR")}</small></div>)}
        </div>
        {Object.entries(NAMES).map(([k, { title, of }]) => data.looks[k] && (
          <div key={k} className="card" style={box}>
            <h3 style={{ margin: "0 0 10px", fontWeight: 800 }}>{title} <small style={{ fontWeight: 400, color: "var(--ink-soft)" }}>전체 기간</small></h3>
            <Bars rows={data.looks[k].slice(0, 12).map(([id, v]) => [(of as Record<string, string>)[id] ?? id, v])} />
          </div>
        ))}
      </div>
    </section>
  );
}
