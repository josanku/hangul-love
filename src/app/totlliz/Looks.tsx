"use client";

import { useEffect, useRef, useState } from "react";
import { hit, tool, toolReady, toStage, type Look } from "./themes";

/**
 * Pictures of ready-made looks. Choosing one puts it in the tool below. While the visitor has not
 * changed it there, the tool keeps following the words typed on this page.
 */
export default function Looks({ looks, notes, chosen, onChoose, min = 240 }: { looks: Look[]; notes?: string[]; chosen: number | null; onChoose: (i: number) => void; min?: number }) {
  const [shots, setShots] = useState<Record<string, string>>({});
  const mine = useRef(false); // changed by hand in the tool
  const keys = looks.map((l) => JSON.stringify(l));
  const all = keys.join("\n");
  const now = chosen === null ? null : keys[chosen] ?? null;

  useEffect(() => {
    const own = (e: MessageEvent) => { if (e.origin === location.origin && e.data?.totlliz === "own") mine.current = true; };
    window.addEventListener("message", own);
    return () => window.removeEventListener("message", own);
  }, []);

  useEffect(() => {
    let live = true;
    const id = setTimeout(async () => {
      const t = await toolReady();
      for (const k of all.split("\n")) {
        if (!live || !t) return;
        const src = await t.draw(JSON.parse(k)).catch(() => "");
        if (live) setShots((s) => ({ ...s, [k]: src }));
      }
    }, 250);
    return () => { live = false; clearTimeout(id); };
  }, [all]);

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
    tool()?.open(l, ...(l.pick ?? [0, l.text.length]));
    onChoose(i);
    hit("promo");
    toStage();
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(min(${min}px, calc(50% - 5px)), 1fr))`, gap: 10 }}>
      {looks.map((l, i) => (
        <button key={i} type="button" aria-pressed={i === chosen} onClick={() => choose(i)}
          style={{ padding: 0, border: "1px solid", borderColor: i === chosen ? "var(--ink)" : "var(--line)", borderRadius: 12, overflow: "hidden", background: "var(--paper)", color: "var(--ink)", cursor: "pointer", font: "inherit", textAlign: "left" }}>
          <span style={{ display: "block", aspectRatio: "600 / 315", background: "#fff" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {shots[keys[i]] && <img src={shots[keys[i]]} alt="" width={600} height={315} style={{ display: "block", width: "100%", height: "auto" }} />}
          </span>
          <span style={{ display: "block", padding: "8px 10px", fontSize: "0.92rem", overflowWrap: "anywhere" }}>
            {l.text.replace(/\s+/g, " ").trim()}
            {notes?.[i] && <span style={{ display: "block", color: "var(--ink-soft)", fontSize: "0.85rem" }}>{notes[i]}</span>}
          </span>
        </button>
      ))}
    </div>
  );
}
