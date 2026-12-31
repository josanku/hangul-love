"use client";

import { useLang } from "@/lib/i18n";

const link = { color: "inherit", textDecoration: "underline" } as const;
const MAIL = "hangul@wehome.me";

/** Copyright and use notice. The CC license covers our texts, pictures and chart only: not the font files (OFL), not what visitors make. */
export default function Rights() {
  const ko = useLang().lang === "ko";
  const cc = (
    <a style={link} rel="license noopener" target="_blank" href={`https://creativecommons.org/licenses/by-nc-nd/4.0/deed.${ko ? "ko" : "en"}`}>CC BY-NC-ND 4.0</a>
  );
  const mail = <a style={link} href={`mailto:${MAIL}`}>{MAIL}</a>;
  const wehome = <a style={link} href="https://wehome.me" target="_blank" rel="noopener">wehome.me</a>;
  return (
    <section id="rights" className="container" aria-label={ko ? "저작권 안내" : "Copyright"} style={{ paddingTop: 28, scrollMarginTop: 60, color: "var(--ink-soft)", fontSize: "0.9rem", lineHeight: 1.7 }}>
      <p style={{ margin: "0 0 4px", fontWeight: 700, color: "var(--ink)" }}>{ko ? "© 2026 조산구 (Jo, SanKu)" : "Copyright © 2026 Jo, SanKu"}</p>
      {ko ? (
        <>
          <p style={{ margin: 0 }}>토틀리즈 한글의 소개 글, 그림, 한글표는 {cc}로 이용할 수 있습니다. 이름을 밝히면 그대로 나눌 수 있지만, 상업적으로 이용하거나 고쳐서 나눌 수 없습니다.</p>
          <p style={{ margin: 0 }}>글꼴 파일은 이 조건이 아니라 SIL Open Font License 1.1을 따릅니다. 방문자가 만들거나 올린 글자와 댓글도 이 조건의 대상이 아닙니다.</p>
          <p style={{ margin: 0 }}>상업적 이용과 그 밖의 문의: {mail} · 위홈 {wehome}</p>
        </>
      ) : (
        <>
          <p style={{ margin: 0 }}>The texts, pictures and Hangul chart of TOTL LIZ are available under {cc}. You may share them unchanged with credit, but not for commercial purposes.</p>
          <p style={{ margin: 0 }}>The font files are not under this license; they follow the SIL Open Font License 1.1. Letters and comments made by visitors are not covered either.</p>
          <p style={{ margin: 0 }}>Commercial use and other inquiries: {mail} · Wehome {wehome}</p>
        </>
      )}
    </section>
  );
}
