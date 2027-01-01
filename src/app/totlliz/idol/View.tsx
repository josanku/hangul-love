"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { IdolFilms } from "../Films";
import Looks from "../Looks";
import NameField from "../NameField";
import Pills from "../Pills";
import ThemePage from "../ThemePage";
import { h2 } from "../ui";
import { useMeans } from "../useMeans";
import { LINES } from "./lines";

type Name = [hangul: string, latin: string];
/** Stage names as fans write them in Hangul. The last list is groups that won newcomer awards in 2025 and 2026. */
const STARS: { team: Name; names: Name[] }[] = [
  { team: ["방탄소년단", "BTS"], names: [["지민", "Jimin"], ["정국", "Jung Kook"], ["뷔", "V"], ["진", "Jin"], ["슈가", "SUGA"], ["제이홉", "j-hope"], ["알엠", "RM"]] },
  { team: ["블랙핑크", "BLACKPINK"], names: [["지수", "JISOO"], ["제니", "JENNIE"], ["로제", "ROSÉ"], ["리사", "LISA"]] },
  { team: ["스트레이 키즈", "Stray Kids"], names: [["방찬", "Bang Chan"], ["리노", "Lee Know"], ["창빈", "Changbin"], ["현진", "Hyunjin"], ["한", "HAN"], ["필릭스", "Felix"], ["승민", "Seungmin"], ["아이엔", "I.N"]] },
  { team: ["뉴진스", "NewJeans"], names: [] },
];
const RISING: Name[] = [["코르티스", "CORTIS"], ["알파드라이브원", "ALPHA DRIVE ONE"], ["롱샷", "LNGSHOT"]];

/** 지민아, 지수야. Names of groups and names that do not end in Hangul are left as they are. */
const call = (n: string, group: boolean) => {
  const c = n.charCodeAt(n.length - 1) - 0xac00;
  return group || c < 0 || c > 11171 ? n : n + (c % 28 ? "아" : "야");
};

export default function View() {
  const { ko, tt } = useLang();
  const means = useMeans();
  const [name, setName] = useState("지민");
  const [g, setG] = useState(0);
  const [at, setAt] = useState<number | null>(0);
  const [open, setOpen] = useState(false);
  const star = name.trim() || "우리 별";
  const group = star === "우리 별" || [...STARS.map((s) => s.team), ...RISING].some(([n]) => n === star);
  // Names of BTS and Blackpink get their group's colors on every other picture
  const team = [10, 11][STARS.slice(0, 2).findIndex((x) => [x.team, ...x.names].some(([n]) => n === star))];
  const looks = LINES[g].list.map(([t, , style], k) => {
    const text = t.replace("{아}", call(star, group)).replace("{}", star), i = text.indexOf(star);
    return { text, pick: [i, i + star.length] as [number, number], ...style, ...(team && k % 2 === 0 ? { col: team } : {}) };
  });
  const chip = ([n, latin]: Name, bold = false) => (
    <button key={n} type="button" aria-pressed={n === name} onClick={() => setName(n)}
      style={{ font: "inherit", fontWeight: bold ? 800 : 500, padding: "0.35em 0.7em", minHeight: 40, borderRadius: 10, border: "1px solid", borderColor: n === name ? "var(--ink)" : "var(--line)", background: n === name ? "var(--paper-2)" : "var(--paper)", color: "var(--ink)", cursor: "pointer" }}>
      {n}{!ko && <span style={{ color: "var(--ink-soft)", fontWeight: 400 }}> {latin}</span>}
    </button>
  );
  return (
    <ThemePage id="idol" title={tt("나의 아이돌에게 한글로 쓰기", "Write to my idol in Hangul")}
      lead={tt("이름을 고르거나 직접 넣으세요. 공연장 팻말에 쓰는 응원, 새해 인사, 생일 축하를 영문 글자로 만든 한글로 써 줍니다.", "Pick a name or type one. Get concert-sign cheers, New Year greetings and birthday wishes in Hangul, drawn with English letters.")}>
      <div style={{ display: "grid", gap: 8, marginBottom: 14 }}>
        {STARS.map((s) => <div key={s.team[0]} style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{chip(s.team, true)}{s.names.map((n) => chip(n))}</div>)}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}><span>{tt("떠오르는 그룹", "Rising groups")}</span>{RISING.map((n) => chip(n, true))}</div>
      </div>
      <div style={{ marginBottom: 14 }}>
        <NameField label={tt("다른 이름 쓰기", "Or type a name")} value={name} placeholder="우리 별" onChange={setName} />
      </div>
      <Pills label={tt("쓸 말", "Kind of message")} items={LINES.map((l) => tt(l.ko, l.en))} at={g} onPick={(i) => { setG(i); setAt(0); setOpen(true); }} />
      <Looks small open={open} onOpen={setOpen} looks={looks} means={LINES[g].list.map(([, en]) => means(en))} chosen={at} onChoose={setAt} />
      <p style={{ margin: "12px 0 0", fontSize: "0.9rem", color: "var(--ink-soft)" }}>{tt("팬이 마음을 전하도록 만든 예시입니다. 가수나 소속사와 관계가 없습니다.", "Examples for fans to send their love. Not affiliated with the artists or their agencies.")}</p>
      <section style={{ marginTop: 30 }}>
        <h2 style={h2}>{tt("영상으로 보는 아이돌 새해 인사", "New Year wishes to idols on film")}</h2>
        <IdolFilms />
      </section>
    </ThemePage>
  );
}
