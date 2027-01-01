"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLang } from "@/lib/i18n";
import { NEW_YEAR } from "../../greetings";
import Rights from "../../Rights";
import SubNav from "../../SubNav";
import { savePictureLink } from "../../photo";
import { hit } from "../../themes";
import { useMeans } from "../../useMeans";

const small = { padding: "0.4em 0.8em", fontSize: "0.9rem" } as const;

/** Finished New Year pictures, ready to save. The files are made in advance: public/totlliz/cards/newyear-01.jpg and so on. */
export default function View() {
  const { tt } = useLang();
  const means = useMeans();
  useEffect(() => { hit("page_pictures"); }, []);
  const save = () => hit("save_picture");
  return (
    <>
      <SubNav />
      <div className="container" style={{ paddingTop: 12, paddingBottom: 24 }}>
        <h1 className="serif" style={{ fontSize: "clamp(1.7rem, 5vw, 2.3rem)", fontWeight: 800, lineHeight: 1.25, margin: "0 0 6px" }}>{tt("새해 인사 그림 {n}가지", "{n} New Year pictures", { n: NEW_YEAR.length })}</h1>
        <p style={{ margin: "0 0 16px", maxWidth: 680, color: "var(--ink-soft)" }}>{tt("마음에 드는 그림을 내려받아 새해 인사로 보내세요. 영문 글자만으로 쓴 한글입니다.", "Save the ones you like and send them as New Year greetings. Each is Hangul written only with English letters.")}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
          <Link href="/totlliz/newyear" className="btn btn-primary">{tt("나도 작성해 보기", "Write my own")}</Link>
          <a href="/totlliz/cards/totlliz-newyear-2027.zip" download className="btn btn-ghost" onClick={save}>{tt("모두 내려받기 (ZIP)", "Download all (ZIP)")}</a>
        </div>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(min(210px, calc(50% - 7px)), 1fr))" }}>
          {NEW_YEAR.map((l, i) => {
            const n = String(i + 1).padStart(2, "0"), src = `/totlliz/cards/newyear-${n}.jpg`, words = l.text.replace(/\s+/g, " ").trim();
            return (
              <li key={n} className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <Link href={`/totlliz/newyear/pictures/${i + 1}`} style={{ display: "block", background: "#fff" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={words} width={1080} height={1080} loading={i < 8 ? "eager" : "lazy"} style={{ display: "block", width: "100%", height: "auto" }} />
                </Link>
                <div style={{ padding: "10px 12px 12px", display: "flex", flexDirection: "column", gap: 8, flex: 1, wordBreak: "keep-all" }}>
                  <span style={{ flex: 1 }}><strong style={{ display: "block", fontWeight: 700 }}>{words}</strong><span dir="auto" style={{ display: "block", fontSize: "0.92rem" }}>{means(l.en)}</span></span>
                  <span style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    <a href={src} download={`totlliz-newyear-${n}.jpg`} className="btn btn-primary" style={small} onClick={(e) => { save(); savePictureLink(e); }}>{tt("내려받기", "Download")}</a>
                    <Link href={`/totlliz/newyear?n=${i + 1}`} className="btn btn-ghost" style={small}>{tt("바꿔 쓰기", "Edit")}</Link>
                    <Link href={`/totlliz/newyear/pictures/${i + 1}`} className="btn btn-ghost" style={small}>{tt("공유", "Share")}</Link>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <Rights />
    </>
  );
}
