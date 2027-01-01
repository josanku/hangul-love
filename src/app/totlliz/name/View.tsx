"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { STYLES, frame, hit, isForeign, toHangul, tool, whyNot, type NameResult, type Variant } from "../themes";
import Looks from "../Looks";
import NameField from "../NameField";
import ThemePage from "../ThemePage";
import { field, h2, pill } from "../ui";
import { useMeans } from "../useMeans";

const WISHES: [string, string][] = [["", "이름만"], ["반가워", "반가워"], ["고마워", "고마워"], ["사랑해", "사랑해"], ["생일 축하해", "생일 축하해"], ["새해 복 많이 받아", "새해 복 많이 받아"]];
// The Hangul is what gets written; visitors who do not read it see the meaning beside it.
const WISHES_EN = ["Name only", "Nice to meet you", "Thank you", "I love you", "Happy birthday", "Happy New Year"];

type Recognizer = { lang: string; start(): void; abort(): void; onresult: ((e: { results: { transcript: string }[][] }) => void) | null; onerror: (() => void) | null; onend: (() => void) | null };
const recognizer = () => {
  const w = window as unknown as Record<string, (new () => Recognizer) | undefined>;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

export default function View() {
  const { lang, ko, tt: t } = useLang();
  const means = useMeans();
  const [input, setInput] = useState("");
  const [asked, setAsked] = useState("");
  const [result, setResult] = useState<NameResult | null>(null);
  const [name, setName] = useState(""); // the Hangul name in use
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState("");
  const [mic, setMic] = useState<"no" | "off" | "on">("no");
  const [copied, setCopied] = useState("");
  const rec = useRef<Recognizer | null>(null);

  const [friend, setFriend] = useState("");
  const [from, setFrom] = useState("");
  const [wish, setWish] = useState(1);
  const [at, setAt] = useState<{ g: "me" | "gift"; i: number }>({ g: "me", i: 0 });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (recognizer()) setMic("off");
    // after an in-site redirect the address is updated a little later than this effect
    const id = setTimeout(() => { if (location.hash === "#gift") document.getElementById("gift")?.scrollIntoView({ behavior: "instant" }); }, 700);
    return () => { clearTimeout(id); rec.current?.abort(); };
  }, []);

  const convert = async (word = input) => {
    word = word.trim();
    if (!word || busy) return;
    setSaid("");
    if (!isForeign(word)) {
      setResult(null);
      setName(word);
      return;
    }
    setBusy(true);
    try {
      const r = await toHangul(word, lang);
      setResult(r);
      setAsked(word);
      setName(r.variants[0].options[0]);
    } catch (e) {
      setSaid(whyNot(e, t));
    }
    setBusy(false);
  };

  const listen = () => {
    const R = recognizer();
    if (!R) return;
    if (mic === "on") return rec.current?.abort();
    const r = (rec.current = new R());
    r.lang = navigator.language || "en-US";
    r.onresult = (e) => {
      const heard = e.results[0]?.[0]?.transcript.replace(/[.,]/g, "").trim().slice(0, 40) ?? "";
      if (heard) { setInput(heard); convert(heard); }
    };
    r.onerror = () => setSaid(t("소리를 알아듣지 못했습니다. 이름을 직접 써 주세요.", "Could not hear you. Please type your name."));
    r.onend = () => setMic("off");
    try { r.start(); setMic("on"); setSaid(""); } catch {}
  };

  const speak = (w: string) => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(w);
    u.lang = "ko-KR";
    speechSynthesis.speak(u);
  };
  const copy = async (w: string) => {
    try { await navigator.clipboard.writeText(w); setCopied(w); setTimeout(() => setCopied(""), 1800); } catch {}
  };

  // countries that share a spelling are shown together
  const spellings = [...(result?.variants ?? []).reduce((m, v) => {
    for (const o of v.options) m.set(o, [...(m.get(o) ?? []), v]);
    return m;
  }, new Map<string, Variant[]>())];

  const me = name || "하늘";
  const all = (w: string): [number, number] => [0, w.length];
  const mine = [
    { text: me, pick: all(me), ...STYLES[5] }, { text: me, pick: all(me), ...STYLES[0] }, { text: me, pick: all(me), ...STYLES[4] },
    { text: `나는\n${me}`, pick: [3, 3 + me.length] as [number, number], ...STYLES[3] },
  ];
  const pal = friend.trim() || "엠마";
  const gift = [pal, WISHES[wish][0].replace("새해 복 많이 받아", "새해 복\n많이 받아"), from.trim() && `${from.trim()} 드림`].filter(Boolean).join("\n");
  const gifts = [2, 0, 4, 1].map((i) => ({ text: gift, pick: all(pal), ...STYLES[i] }));

  const send = async () => {
    if (at.g !== "gift") {
      tool()?.open(gifts[0], 0, 0, true);
      setAt({ g: "gift", i: 0 });
    }
    hit("gift");
    await new Promise((r) => setTimeout(r, 350)); // a name typed just now reaches the tool first
    frame()?.contentDocument?.getElementById("sns")?.click();
  };

  return (
    <ThemePage id="name" gift={at.g === "gift" ? pal : undefined} title={t("내 이름을 한글로 쓰기", "My name in Hangul")}
      lead={t("어느 나라 이름이든 소리 나는 대로 한글로 바꾸고, 영문 글자로 그려 줍니다.", "Any name, from any language, written in Hangul by its sound and drawn with English letters.")}>
      <form onSubmit={(e) => { e.preventDefault(); convert(); }} style={{ display: "flex", flexWrap: "wrap", gap: 8, maxWidth: 560 }}>
        <input aria-label={t("내 이름", "My name")} value={input} maxLength={40} placeholder={t("Emma, 健太, 하늘", "Emma, 健太, José")} autoComplete="off" onChange={(e) => setInput(e.target.value)} style={{ ...field, flex: "1 1 180px" }} />
        <button className="btn btn-primary" style={pill} disabled={busy || !input.trim()}>{busy ? t("바꾸는 중", "Converting") : t("한글로 쓰기", "Write in Hangul")}</button>
        {mic !== "no" && <button type="button" className="btn btn-ghost" style={pill} aria-pressed={mic === "on"} onClick={listen}>{mic === "on" ? t("듣는 중", "Listening") : t("말로 하기", "Say it")}</button>}
      </form>
      <p role="status" style={{ margin: said ? "8px 0 0" : 0, color: "var(--red)" }}>{said}</p>

      {result && (
        <div style={{ marginTop: 14, border: "1px solid var(--line)", borderRadius: 12, padding: "4px 16px 14px", maxWidth: 720 }}>
          {spellings.map(([o, where]) => (
            <div key={o} style={{ padding: "12px 0", borderBottom: "1px solid var(--line)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
                <strong style={{ fontSize: "1.7rem", lineHeight: 1.2, marginRight: 6, overflowWrap: "anywhere" }}>{o}</strong>
                {spellings.length > 1 && <button type="button" className={`btn ${o === name ? "btn-primary" : "btn-ghost"}`} style={pill} aria-pressed={o === name} onClick={() => { setName(o); setAt({ g: "me", i: 0 }); }}>{o === name ? t("쓰는 이름", "In use") : t("이 이름 쓰기", "Use this")}</button>}
                <button type="button" className="btn btn-ghost" style={pill} onClick={() => speak(o)}>{t("듣기", "Listen")}</button>
                <button type="button" className="btn btn-ghost" style={pill} onClick={() => copy(o)}>{copied === o ? t("복사됨", "Copied") : t("복사", "Copy")}</button>
              </div>
              <div style={{ marginTop: 6, fontSize: "0.9rem", color: "var(--ink-soft)" }}>{where.map((v) => `${v.flag} ${v.country} ${v.ipa}`.trim()).join("  ·  ")}</div>
            </div>
          ))}
          {result.origin && <p style={{ margin: "12px 0 0", fontSize: "0.95rem" }}>{result.origin}</p>}
          <p style={{ margin: "12px 0 0" }}>
            <a href={`https://www.myhangulname.com/?name=${encodeURIComponent(asked)}`} target="_blank" rel="noopener" style={{ textDecoration: "underline" }}>{t("마이한글네임에서 이름 카드 만들기", "Make a name card at My Hangul Name")}</a>
          </p>
        </div>
      )}

      <div style={{ marginTop: 18 }}>
        <Looks looks={mine} means={["", "", "", ko ? `I am ${me}` : t("", "I am {n}", { n: me })]} chosen={at.g === "me" ? at.i : null} onChoose={(i) => setAt({ g: "me", i })} min={220} />
      </div>

      <section id="gift" aria-labelledby="gift-title" style={{ marginTop: 34, scrollMarginTop: 80 }}>
        <h2 id="gift-title" style={h2}>{t("친구에게 한글아트로 선물하기", "Gift a friend their Hangul name")}</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 24px" }}>
          <NameField label={t("친구 이름", "Friend's name")} value={friend} placeholder="엠마" onChange={setFriend} />
          <NameField label={t("보내는 사람(선택)", "From (optional)")} value={from} placeholder={me} onChange={setFrom} />
        </div>
        <div role="group" aria-label={t("함께 쓸 말", "Message")} style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "12px 0" }}>
          {WISHES.map(([w, label], i) => (
            <button key={label} type="button" aria-pressed={i === wish} className="btn btn-ghost" style={{ ...pill, borderColor: i === wish ? "var(--ink)" : undefined }} onClick={() => setWish(i)}>{ko || !w ? t(label, WISHES_EN[i]) : `${w} (${t(label, WISHES_EN[i])})`}</button>
          ))}
        </div>
        <Looks looks={gifts} means={gifts.map(() => (wish ? means(WISHES_EN[wish]) : ""))} chosen={at.g === "gift" ? at.i : null} onChoose={(i) => setAt({ g: "gift", i })} min={220} />
        <button type="button" className="btn btn-primary" style={{ marginTop: 14 }} disabled={!friend.trim()} onClick={send}>{t("선물 보내기", "Send the gift")}</button>
        {!friend.trim() && <span style={{ marginLeft: 12, color: "var(--ink-soft)" }}>{t("친구 이름을 먼저 써 주세요.", "Type your friend's name first.")}</span>}
      </section>
    </ThemePage>
  );
}
