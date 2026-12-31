"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";

/** Settings of the tool; anything left out keeps its first-screen value. */
type Look = { text: string; font?: string; lay?: number; col?: number; oh?: number; ohw?: number; same?: boolean; fl?: number };
type Tool = { draw(o: Look): Promise<string>; open(o: Look, from: number, to: number): void };
type Theme = { id: string; ko: string; en: string; name?: string; ask?: [string, string]; looks: Look[] };

const PLAIN = { lay: 0, same: false, oh: 0 } as const;
/** `{n}` is the name typed by the visitor. col: 0 root colors, 2 photo colors, 4 by sound, 5 mixed. oh: 2 heart, 3 flower, 5 flowers, 6 sun. */
const THEMES: Theme[] = [
  { id: "newyear", ko: "영문으로 한글 새해 인사", en: "New Year greeting", looks: [
    { text: "새해 복 많이 \n받으세요\n2027" },
    { text: "건강하고\n행복한 새해", font: "Bodoni", ...PLAIN, col: 0 },
    { text: "새해에도\n사랑해요", font: "Lobster", col: 2, oh: 2 },
  ] },
  { id: "name", ko: "내 이름 쓰기", en: "Write my name", name: "하늘", ask: ["내 이름", "My name"], looks: [
    { text: "{n}", font: "Times", ...PLAIN, col: 0 },
    { text: "{n}", col: 5, oh: 3 },
    { text: "나는\n{n}", font: "Limelight", col: 4, oh: 6 },
  ] },
  { id: "gift", ko: "친구에게 한글 이름 선물", en: "Gift a Hangul name", name: "엠마", ask: ["친구 이름", "Friend's name"], looks: [
    { text: "{n}", font: "Abril", col: 2, oh: 2 },
    { text: "{n}에게\n한글을", font: "Cinzel", ...PLAIN, col: 0 },
    { text: "{n}\n생일 축하해", col: 5, oh: 5 },
  ] },
  { id: "idol", ko: "나의 아이돌 이름 쓰기", en: "Write my idol's name", name: "우리 별", ask: ["아이돌 이름", "Idol's name"], looks: [
    { text: "{n}\n최고야", col: 5, oh: 6 },
    { text: "{n}\n사랑해", font: "Rye", col: 2, oh: 2 },
    { text: "{n}\n응원해", font: "Limelight", col: 4, oh: 5 },
  ] },
];

const frame = () => document.querySelector<HTMLIFrameElement>("#try iframe");
const tool = () => (frame()?.contentWindow as (Window & { totlliz?: Tool }) | null | undefined)?.totlliz;

export default function Promo() {
  const { lang } = useLang();
  const t = (ko: string, en: string) => (lang === "ko" ? ko : en);
  const [theme, setTheme] = useState(THEMES[0]);
  const [name, setName] = useState("");
  const [shots, setShots] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState("");
  const turn = useRef(0);

  // hangul.love/totlliz?go=name opens a theme directly
  useEffect(() => {
    const go = THEMES.find((x) => x.id === new URLSearchParams(location.search).get("go"));
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (go) setTheme(go);
  }, []);

  const word = name.trim() || theme.name || "";
  useEffect(() => {
    const mine = ++turn.current;
    const run = async () => {
      for (let i = 0; i < 100 && !tool(); i++) await new Promise((r) => setTimeout(r, 150));
      const got: string[] = [];
      for (const look of theme.looks) {
        const src = await tool()?.draw({ ...look, text: look.text.replace("{n}", word) }).catch(() => "");
        if (mine !== turn.current) return;
        got.push(src ?? "");
      }
      setShots(got);
    };
    const id = setTimeout(run, 250);
    return () => clearTimeout(id);
  }, [theme, word]);

  const choose = (look: Look) => {
    const at = look.text.indexOf("{n}");
    const text = look.text.replace("{n}", word);
    tool()?.open({ ...look, text }, Math.max(0, at), at < 0 ? text.length : at + word.length);
    navigator.sendBeacon?.("/api/totlliz/event", JSON.stringify({ e: "promo" }));
    const f = frame(), wall = f?.contentDocument?.getElementById("wall");
    if (f && wall) window.scrollTo({ top: scrollY + f.getBoundingClientRect().top + wall.offsetTop - 60, behavior: "smooth" });
  };

  const toHangul = async () => {
    if (busy) return;
    setBusy(true);
    setSaid("");
    try {
      const r = await fetch("https://www.myhangulname.com/api/v1/transliterate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: name.trim(), lang: "en" }),
        signal: AbortSignal.timeout(20_000),
      });
      const d = await r.json();
      const got = d.variants?.[0]?.options?.[0];
      if (!r.ok || typeof got !== "string") throw 0;
      setName(got);
    } catch {
      setSaid(t("한글로 바꾸지 못했습니다. 잠시 뒤 다시 눌러 주세요.", "Could not convert. Please try again later."));
    }
    setBusy(false);
  };

  return (
    <section id="ideas" className="container" aria-labelledby="ideas-title" style={{ padding: "4px 20px 20px" }}>
      <h2 id="ideas-title" style={{ fontSize: "1.15rem", fontWeight: 800, margin: "0 0 10px" }}>{t("골라서 바꿔 써 보세요", "Pick one and make it yours")}</h2>
      <div role="group" aria-label={t("예시 주제", "Themes")} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {THEMES.map((x) => (
          <button key={x.id} type="button" aria-pressed={x === theme} className={`btn ${x === theme ? "btn-primary" : "btn-ghost"}`} style={{ padding: "0.45em 1em" }}
            onClick={() => { if (x !== theme) { setTheme(x); setShots([]); setSaid(""); setName(""); } }}>
            {t(x.ko, x.en)}
          </button>
        ))}
      </div>
      {theme.ask && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginTop: 12 }}>
          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ whiteSpace: "nowrap" }}>{t(...theme.ask)}</span>
            <input value={name} maxLength={20} placeholder={theme.name} onChange={(e) => setName(e.target.value)} autoComplete="off"
              style={{ width: 170, padding: "0.5em 0.8em", borderRadius: 10, border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink)", font: "inherit", fontSize: 16 }} />
          </label>
          {/[A-Za-z\u00C0-\u024F\u0400-\u04FF\u3040-\u30FF\u4E00-\u9FFF]/.test(name) && (
            <button type="button" className="btn btn-primary" style={{ padding: "0.45em 1em" }} disabled={busy} onClick={toHangul}>{busy ? t("바꾸는 중", "Converting") : t("한글로 바꾸기", "Convert to Hangul")}</button>
          )}
          <a href="https://www.myhangulname.com" target="_blank" rel="noopener" style={{ color: "var(--ink-soft)", textDecoration: "underline" }}>{t("외국 이름을 한글로, myhangulname.com", "Get your Hangul name at myhangulname.com")}</a>
        </div>
      )}
      <p role="status" style={{ margin: said ? "8px 0 0" : 0, color: "var(--red)" }}>{said}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10, marginTop: 12, maxWidth: 900 }}>
        {theme.looks.map((look, i) => {
          const text = look.text.replace("{n}", word).replace(/\s+/g, " ").trim();
          return (
            <button key={theme.id + i} type="button" onClick={() => choose(look)}
              style={{ padding: 0, border: "1px solid var(--line)", borderRadius: 12, overflow: "hidden", background: "var(--paper)", color: "var(--ink)", cursor: "pointer", font: "inherit", textAlign: "left" }}>
              <span style={{ display: "block", aspectRatio: "600 / 315", background: "#fff" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {shots[i] && <img src={shots[i]} alt="" width={600} height={315} style={{ display: "block", width: "100%", height: "auto" }} />}
              </span>
              <span style={{ display: "block", padding: "8px 10px", fontSize: "0.9rem", overflowWrap: "anywhere" }}>{text}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
