"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

/** Invites visitors to write a New Year greeting. Shown on the home page and the tool's first screen. */
export default function NewYearBanner() {
  const { tt } = useLang();
  return (
    <section className="container" aria-labelledby="ny-banner" style={{ paddingTop: 8, paddingBottom: 20 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px", padding: 18, border: "1px solid var(--line)", borderRadius: 16, background: "var(--paper)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/totlliz/cards/newyear-01.jpg" alt="새해 복 많이 받으세요 2027" width={170} height={170} style={{ display: "block", flex: "none", width: 130, height: 130, borderRadius: 10 }} />
        <div style={{ flex: "1 1 240px" }}>
          <h2 id="ny-banner" className="serif" style={{ margin: "0 0 4px", fontSize: "clamp(1.35rem, 4.6vw, 1.9rem)", fontWeight: 800, lineHeight: 1.3, wordBreak: "keep-all" }}>{tt("토틀리즈 한글로 새해 인사 전하세요", "Send New Year wishes in TOTL LIZ Hangul")}</h2>
          <p style={{ margin: "0 0 12px", color: "var(--ink-soft)", wordBreak: "keep-all" }}>{tt("하고 싶은 말을 쓰면 영문 글자로 만든 한글 그림이 됩니다. 바로 보내세요.", "Type your words and they become a Hangul picture made of English letters, ready to send.")}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Link href="/totlliz/newyear" className="btn btn-primary">{tt("새해 인사 쓰기", "Write a greeting")}</Link>
            <Link href="/totlliz/newyear/pictures" className="btn btn-ghost">{tt("완성된 그림 내려받기", "Download finished pictures")}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
