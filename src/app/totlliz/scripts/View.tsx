"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import Rights from "../Rights";
import SubNav from "../SubNav";
import { SCRIPTS } from "./list";

export default function View() {
  const { tt } = useLang();
  return (
    <>
      <SubNav here="scripts" />
      <div className="container" style={{ paddingTop: 12, paddingBottom: 32 }}>
        <h1 className="serif" style={{ fontSize: "clamp(1.7rem, 5vw, 2.3rem)", fontWeight: 800, lineHeight: 1.25, margin: "0 0 6px", wordBreak: "keep-all" }}>{tt("다른 문자로 한글 써 보기", "Hangul in other scripts")}</h1>
        <p style={{ margin: "0 0 24px", maxWidth: "44em", wordBreak: "keep-all" }}>{tt("세계 여러 문자의 모양을 빌려 한글을 씁니다. 소리가 아니라 모양만 빌립니다.", "Hangul drawn with the letters of the world's scripts. Only the shapes are borrowed, not the sounds.")}</p>
        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))" }}>
          {SCRIPTS.map((s) => (
            <Link key={s.id} href={s.href} style={{ textDecoration: "none", color: "inherit" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/totlliz/scripts/${s.id}.jpg`} alt="" width={800} height={450} loading="lazy" style={{ display: "block", width: "100%", height: "auto", borderRadius: 12, border: "1px solid var(--line)", background: "#fff" }} />
              <strong style={{ display: "block", marginTop: 8 }}>{tt(...s.name)}{s.trial && <span style={{ fontWeight: 400, color: "var(--ink-soft)", fontSize: "0.85rem" }}> · {tt("실험판", "Trial")}</span>}</strong>
              <span style={{ color: "var(--ink-soft)" }}>{tt(...s.about)}</span>
            </Link>
          ))}
        </div>
      </div>
      <Rights />
    </>
  );
}
