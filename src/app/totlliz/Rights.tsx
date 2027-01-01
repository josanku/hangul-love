"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";

const link = { color: "inherit", textDecoration: "underline" } as const;
const MAIL = "hangul@wehome.me";

/** Puts links where a translated sentence has {name} marks. */
const fill = (s: string, parts: Record<string, ReactNode>) => s.split(/\{(\w+)\}/).map((x, i) => <Fragment key={i}>{i % 2 ? parts[x] : x}</Fragment>);

/** Copyright and use notice. The CC license covers our texts, pictures and chart only: not the font files (OFL), not what visitors make. */
export default function Rights() {
  const { lang, tt } = useLang();
  const cc = (
    <a style={link} rel="license noopener" target="_blank" href={`https://creativecommons.org/licenses/by-nc-nd/4.0/deed.${lang === "zh" ? "zh-hans" : lang}`}>CC BY-NC-ND 4.0</a>
  );
  const mail = <a style={link} href={`mailto:${MAIL}`}>{MAIL}</a>;
  const form = <Link style={link} href="/propose?about=license">{tt("협력 제안", "proposal form")}</Link>;
  const wehome = <a style={link} href="https://wehome.me" target="_blank" rel="noopener">wehome.me</a>;
  return (
    <section id="rights" className="container" aria-label={tt("저작권 안내", "Copyright")} style={{ paddingTop: 28, scrollMarginTop: 60, color: "var(--ink-soft)", fontSize: "0.9rem", lineHeight: 1.7 }}>
      <p style={{ margin: "0 0 4px", fontWeight: 700, color: "var(--ink)" }}>{tt("© 2026 조산구 (Jo, SanKu)", "Copyright © 2026 Jo, SanKu")}</p>
      <p style={{ margin: 0 }}>{fill(tt("토틀리즈 한글의 소개 글, 그림, 한글표는 이름을 밝히고 누구나 그대로 나눌 수 있습니다({cc}). 상업적으로 이용하거나 고쳐서 나누려면 사전 서면 허가를 받아야 합니다.", "You are welcome to share the texts, pictures and Hangul chart of TOTL LIZ unchanged, with credit ({cc}). Commercial use and sharing of changed versions require prior written permission."), { cc })}</p>
      <p style={{ margin: 0 }}>{tt("글꼴 파일은 SIL Open Font License 1.1을 따릅니다. 방문자가 만들거나 올린 글자와 댓글은 이 안내의 대상이 아닙니다.", "The font files follow the SIL Open Font License 1.1. Letters and comments made by visitors are not covered by this notice.")}</p>
      <p style={{ margin: 0 }}>{tt("저장하거나 공유하거나 복사한 글은 누가 썼는지 남기지 않고 횟수만 셉니다. 여러 사람이 쓴 말은 '많이 쓴 말'에 보입니다.", "Words you save, share or copy are counted without any record of who wrote them. Words that several people write appear in the list of most written words.")}</p>
      <p style={{ margin: 0 }}>{fill(tt("허가 신청과 문의: {form} 또는 {mail} · 위홈 {wehome}", "Permission and inquiries: {form} or {mail} · Wehome {wehome}"), { form, mail, wehome })}</p>
    </section>
  );
}
