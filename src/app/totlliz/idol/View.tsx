"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { type Look } from "../themes";
import Looks from "../Looks";
import NameField from "../NameField";
import Pills from "../Pills";
import ThemePage from "../ThemePage";

type Name = [hangul: string, latin: string];
/** Stage names as fans write them in Hangul. The last list is groups that won newcomer awards in 2025 and 2026. */
const STARS: { team: Name; names: Name[] }[] = [
  { team: ["방탄소년단", "BTS"], names: [["지민", "Jimin"], ["정국", "Jung Kook"], ["뷔", "V"], ["진", "Jin"], ["슈가", "SUGA"], ["제이홉", "j-hope"], ["알엠", "RM"]] },
  { team: ["블랙핑크", "BLACKPINK"], names: [["지수", "JISOO"], ["제니", "JENNIE"], ["로제", "ROSÉ"], ["리사", "LISA"]] },
  { team: ["스트레이 키즈", "Stray Kids"], names: [["방찬", "Bang Chan"], ["리노", "Lee Know"], ["창빈", "Changbin"], ["현진", "Hyunjin"], ["한", "HAN"], ["필릭스", "Felix"], ["승민", "Seungmin"], ["아이엔", "I.N"]] },
];
const RISING: Name[] = [["코르티스", "CORTIS"], ["알파드라이브원", "ALPHA DRIVE ONE"], ["롱샷", "LNGSHOT"]];

// "{}" is the name, "{아}" the name with the ending used to call someone.
type Line = [text: string, en: string, style: Omit<Look, "text">];
const UP = { lay: 0, same: false, oh: 0 } as const;
const LINES: { ko: string; en: string; list: Line[] }[] = [
  { ko: "응원 팻말", en: "Cheering signs", list: [
    ["{}\n사랑해", "I love you", { font: "Lobster", col: 2, oh: 2 }],
    ["{아}\n여기 봐 줘", "Look over here", { font: "Rye", col: 5, oh: 1 }],
    ["{}\n최고야", "You are the best", { font: "Limelight", col: 4, oh: 6 }],
    ["{}\n꽃길만 걷자", "May your path be all flowers", { font: "Abril", col: 2, oh: 5 }],
    ["너라서\n고마워\n{}", "Thank you for being you", { font: "Bodoni", ...UP, col: 0 }],
    ["{}\n내 심장\n가져가", "Take my heart", { font: "Cherry", col: 5, oh: 2 }],
    ["웃어 줘\n{}", "Smile for me", { font: "Bubbles", col: 5, oh: 1 }],
    ["{}\n나의 별", "My star", { font: "Codystar", ...UP, col: 3, ink: "#1B3F94", oh: 6 }],
    ["오늘도\n빛나\n{}", "You shine today too", { font: "Futura", ...UP, col: 4, oh: 6 }],
    ["{}\n보고 싶었어", "I missed you", { font: "Candy", col: 2, oh: 2 }],
    ["우리가\n지켜 줄게\n{}", "We will protect you", { font: "Oswald", ...UP, col: 0 }],
    ["{}\n영원히 함께", "Together forever", { font: "Playfair", ...UP, col: 0, oh: 2 }],
  ] },
  { ko: "새해 인사", en: "New Year", list: [
    ["{}\n새해 복\n많이 받아", "Happy New Year", { col: 5, oh: 3 }],
    ["{}\n올해도\n네 편이야", "On your side this year too", { font: "Bodoni", ...UP, col: 0 }],
    ["새해에도\n빛나 줘\n{}", "Keep shining this year", { font: "Limelight", col: 4, oh: 6 }],
    ["{}\n아프지 말고\n건강해", "Stay well and healthy", { font: "Slab", ...UP, col: 2, oh: 1 }],
    ["새해 첫 응원은\n{}", "My first cheer of the year is for you", { font: "Oswald", ...UP, col: 0, oh: 6 }],
    ["{}\n올해도\n함께 걷자", "Let us walk together again", { font: "Typewriter", ...UP, col: 3 }],
    ["{}\n새해에도\n사랑해", "I love you in the new year too", { font: "Lobster", col: 2, oh: 2 }],
    ["{}\n좋은 꿈\n꾸는 한 해", "A year of good dreams", { font: "Abril", col: 2, oh: 5 }],
  ] },
  { ko: "생일 축하", en: "Birthday", list: [
    ["{}\n생일 축하해", "Happy birthday", { font: "Cherry", col: 5, oh: 5 }],
    ["{}\n태어나 줘서\n고마워", "Thank you for being born", { font: "Lobster", col: 2, oh: 2 }],
    ["오늘은\n{}의 날", "Today is your day", { font: "Limelight", col: 4, oh: 6 }],
    ["{아}\n네가 있어\n행복해", "I am happy because of you", { font: "Playfair", ...UP, col: 0, oh: 1 }],
    ["생일 축하해\n사랑해\n{}", "Happy birthday, I love you", { font: "Candy", col: 2, oh: 2 }],
    ["{}\n매일이\n생일이길", "May every day be your birthday", { font: "Rampart", ...UP, col: 2, oh: 3 }],
    ["우리의 봄\n{}", "You are our spring", { font: "Chancery", col: 4, oh: 3 }],
    ["{}\n미역국\n먹었어?", "Did you have your birthday seaweed soup?", { font: "Typewriter", ...UP, col: 3 }],
  ] },
];

/** 지민아, 지수야. Names of groups and names that do not end in Hangul are left as they are. */
const call = (n: string, group: boolean) => {
  const c = n.charCodeAt(n.length - 1) - 0xac00;
  return group || c < 0 || c > 11171 ? n : n + (c % 28 ? "아" : "야");
};

export default function View() {
  const { ko, tt } = useLang();
  const [name, setName] = useState("지민");
  const [g, setG] = useState(0);
  const [at, setAt] = useState<number | null>(0);
  const star = name.trim() || "우리 별";
  const group = star === "우리 별" || [...STARS.map((s) => s.team), ...RISING].some(([n]) => n === star);
  const looks = LINES[g].list.map(([t, , style]) => {
    const text = t.replace("{아}", call(star, group)).replace("{}", star), i = text.indexOf(star);
    return { text, pick: [i, i + star.length] as [number, number], ...style };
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
      <Pills label={tt("쓸 말", "Kind of message")} items={LINES.map((l) => tt(l.ko, l.en))} at={g} onPick={(i) => { setG(i); setAt(0); }} />
      <Looks small looks={looks} notes={ko ? undefined : LINES[g].list.map(([, en]) => tt("", en))} chosen={at} onChoose={setAt} />
      <p style={{ margin: "12px 0 0", fontSize: "0.9rem", color: "var(--ink-soft)" }}>{tt("팬이 마음을 전하도록 만든 예시입니다. 가수나 소속사와 관계가 없습니다.", "Examples for fans to send their love. Not affiliated with the artists or their agencies.")}</p>
    </ThemePage>
  );
}
