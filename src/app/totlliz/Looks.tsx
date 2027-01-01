"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { hit, tool, toolReady, toStage, type Look } from "./themes";
import { pill } from "./ui";

const MAX = 5; // the same as MAX in public/totlliz/film.js

/**
 * Pictures of ready-made looks. Choosing one puts it in the tool below. While the visitor has not
 * changed it there, the tool keeps following the words typed on this page.
 * `small` shows many at once: square pictures, three in a row on a phone. They stay folded behind a
 * button until asked for (`open`, `onOpen`), so that the picture in the tool is not lost among them.
 */
export default function Looks({ looks, names, means, notes, chosen, onChoose, min = 240, small, open = true, onOpen, nameFont }: { looks: Look[]; /** Written under the picture when it differs from the text, such as a word broken over two lines. */ names?: string[]; /** What each one says, in the visitor's language. */ means?: string[]; notes?: string[]; chosen: number | null; onChoose: (i: number) => void; min?: number; nameFont?: string; small?: boolean; open?: boolean; onOpen?: (on: boolean) => void }) {
  const [shots, setShots] = useState<Record<string, string>>({});
  const { tt } = useLang();
  const [picked, setPicked] = useState<string[] | null>(null); // looks going into one film, in order; null while not choosing
  const mine = useRef(false); // changed by hand in the tool
  const height = small ? 600 : 315;
  const keys = looks.map((l) => JSON.stringify(l));
  const all = keys.join("\n");
  const now = chosen === null ? null : keys[chosen] ?? null;

  useEffect(() => {
    const own = (e: MessageEvent) => { if (e.origin === location.origin && e.data?.totlliz === "own") mine.current = true; };
    window.addEventListener("message", own);
    return () => window.removeEventListener("message", own);
  }, []);

  useEffect(() => {
    if (!open) return;
    let live = true;
    const id = setTimeout(async () => {
      const t = await toolReady();
      for (const k of all.split("\n")) {
        if (!live || !t) return;
        const src = await t.draw(JSON.parse(k), height).catch(() => "");
        if (live) setShots((s) => ({ ...s, [k]: src }));
      }
    }, 250);
    return () => { live = false; clearTimeout(id); };
  }, [all, height, open]);

  useEffect(() => {
    if (now === null) return;
    let live = true;
    const id = setTimeout(async () => {
      const t = await toolReady();
      if (live && !mine.current) t?.open(JSON.parse(now), 0, 0, true);
    }, 200);
    return () => { live = false; clearTimeout(id); };
  }, [now]);

  const choose = (i: number) => {
    const l = looks[i];
    mine.current = false;
    tool()?.open(JSON.parse(keys[i]), ...(l.pick ?? [0, l.text.length]));
    onChoose(i);
    hit("promo");
    toStage();
  };

  const pick = (k: string) => setPicked((p) => !p ? p : p.includes(k) ? p.filter((x) => x !== k) : p.length < MAX ? [...p, k] : p);
  const film = () => {
    if (!picked?.length) return;
    tool()?.arm();
    window.postMessage({ totlliz: "film", looks: picked.map((k) => JSON.parse(k)) }, location.origin);
  };

  return (
    <>
    {onOpen && <button type="button" aria-expanded={open} className={`btn ${open ? "btn-ghost" : "btn-primary"}`} style={{ marginBottom: 12 }} onClick={() => { onOpen(!open); setPicked(null); }}>{open ? tt("그림 접기", "Hide the pictures") : tt("그림 {n}장 보고 고르기", "Choose from {n} pictures", { n: looks.length })}</button>}
    {open && small && (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 10, ...(picked ? { position: "sticky", top: 64, zIndex: 5, padding: "10px 12px", border: "1px solid var(--line)", borderRadius: 12, background: "var(--paper)" } : {}) }}>
        {picked ? (
          <>
            <span role="status" style={{ flex: "1 1 200px" }}>{tt("동영상에 넣을 그림을 차례로 고르세요. {n}/{max}", "Choose pictures for the video, in order. {n}/{max}", { n: picked.length, max: MAX })}</span>
            <button type="button" className="btn btn-primary" style={pill} disabled={!picked.length} onClick={film}>{tt("동영상 만들기", "Make a video")}</button>
            <button type="button" className="btn btn-ghost" style={pill} onClick={() => setPicked(null)}>{tt("그만두기", "Cancel")}</button>
          </>
        ) : <button type="button" className="btn btn-ghost" style={pill} onClick={() => setPicked([])}>{tt("여러 장 골라 동영상 만들기", "Make a video from several pictures")}</button>}
      </div>
    )}
    {open && <div style={{ display: "grid", gridTemplateColumns: small ? "repeat(auto-fill, minmax(min(150px, calc((100% - 16px) / 3)), 1fr))" : `repeat(auto-fill, minmax(min(${min}px, calc(50% - 5px)), 1fr))`, gap: small ? 8 : 10 }}>
      {looks.map((l, i) => (
        <button key={i} type="button" aria-pressed={picked ? picked.includes(keys[i]) : i === chosen} onClick={() => (picked ? pick(keys[i]) : choose(i))}
          style={{ position: "relative", outline: picked?.includes(keys[i]) ? "3px solid var(--accent)" : undefined, display: "flex", flexDirection: "column", alignItems: "stretch", padding: 0, border: "1px solid", borderColor: i === chosen ? "var(--ink)" : "var(--line)", borderRadius: 12, overflow: "hidden", background: "var(--paper)", color: "var(--ink)", cursor: "pointer", font: "inherit", textAlign: "left" }}>
          {picked && <span aria-hidden="true" style={{ position: "absolute", top: 6, left: 6, width: 28, height: 28, display: "grid", placeItems: "center", borderRadius: 14, border: "2px solid var(--accent)", background: picked.includes(keys[i]) ? "var(--accent)" : "#fff", color: "#fff", fontWeight: 800, fontSize: "0.9rem" }}>{picked.indexOf(keys[i]) + 1 || ""}</span>}
          <span style={{ display: "block", aspectRatio: `600 / ${height}`, background: "#fff" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {shots[keys[i]] && <img src={shots[keys[i]]} alt="" width={600} height={height} style={{ display: "block", width: "100%", height: "auto" }} />}
          </span>
          <span style={{ display: "block", padding: small ? "6px 8px" : "8px 10px", fontSize: small ? "0.8rem" : "0.92rem", lineHeight: small ? 1.35 : undefined, wordBreak: "keep-all", overflowWrap: "anywhere" }}>
            <strong style={{ display: "block", fontWeight: nameFont ? 400 : 700, ...(nameFont && { fontFamily: nameFont, fontSize: "1.45rem", lineHeight: 1.5 }) }}>{names?.[i] ?? l.text.replace(/\s+/g, " ").trim()}</strong>
            {means?.[i] && <span dir="auto" style={{ display: "block", marginTop: 1 }}>{means[i]}</span>}
            {notes?.[i] && <span style={{ display: "block", color: "var(--ink-soft)", fontSize: "0.85rem" }}>{notes[i]}</span>}
          </span>
        </button>
      ))}
    </div>}
    </>
  );
}
