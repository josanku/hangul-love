"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { toStage } from "./themes";

const card = { display: "block", width: "100%", height: "auto", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" } as const;
const MORE: [file: string, alt: string][] = [["love", "VT ZTO TOH OF, 사랑해요"], ["hi", "OTL LFO, 안녕"], ["meme", "DID, 밈"]];

/** Five Korean words in upright English letters. The button turns them and shows three more. */
export default function Quiz() {
  const { ko, tt } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(min(220px, 100%), 1fr))", maxWidth: 1080, alignItems: "start" }}>
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/totlliz/quiz/${open ? "five-answers" : "five"}.jpg`} width={1080} height={1350} loading="lazy" style={card}
          alt={open ? "안녕, 사랑해, 심심해, 라면, 퇴근" : "OTL LFO, VT ZTO TOH, VID VID TOH, ZT DFL, ETI LIL"} />
        {open && <p style={{ margin: "8px 0 0", wordBreak: "keep-all" }}>{tt("안녕 · 사랑해 · 심심해 · 라면 · 퇴근", "Hi · I love you · I'm bored · Ramyeon · Off work")}{ko && <><br />Hi · I love you · I&apos;m bored · Ramyeon · Off work</>}</p>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
          <button type="button" className={`btn ${open ? "btn-ghost" : "btn-primary"}`} aria-pressed={open} onClick={() => setOpen(!open)}>{open ? tt("문제 다시 보기", "Back to the question") : tt("정답 보기", "Show the answers")}</button>
          {open && <button type="button" className="btn btn-primary" onClick={() => toStage()}>{tt("내 말 써 보기", "Write my own words")}</button>}
        </div>
      </div>
      {open && MORE.map(([f, alt]) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={f} src={`/totlliz/quiz/${f}.jpg`} alt={alt} width={1080} height={1350} loading="lazy" style={card} />
      ))}
    </div>
  );
}
