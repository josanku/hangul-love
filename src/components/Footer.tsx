"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stay } from "@/lib/enPath";
import { useLang, tr } from "@/lib/i18n";
import Signature from "./Signature";

export default function Footer() {
  const { lang } = useLang();
  const here = usePathname() ?? "/";
  return (
    <footer style={{ borderTop: "1px solid var(--line)", marginTop: 64, padding: "36px 0", color: "var(--ink-soft)" }}>
      <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 800, marginBottom: 4 }}>
            <span style={{ color: "var(--red)" }}>한글</span>
            <span style={{ color: "var(--blue)" }}>.love</span>
          </div>
          <div style={{ fontSize: "0.9rem" }}>{tr("site.tagline", lang)}</div>
        </div>
        <nav style={{ display: "flex", gap: 18, flexWrap: "wrap", fontSize: "0.9rem" }}>
          <Link href={stay(here, "/book")} style={{ textDecoration: "none" }}>{tr("nav.book", lang)}</Link>
          <Link href={stay(here, "/learn")} style={{ textDecoration: "none" }}>{tr("nav.learn", lang)}</Link>
          <Link href={stay(here, "/59")} style={{ textDecoration: "none" }}>{tr("nav.59", lang)}</Link>
          <Link href={stay(here, "/ime")} style={{ textDecoration: "none" }}>{tr("nav.ime", lang)}</Link>
          <Link href={stay(here, "/art")} style={{ textDecoration: "none" }}>{tr("nav.art", lang)}</Link>
          <Link href={stay(here, "/totlliz")} style={{ textDecoration: "none" }}>{tr("nav.totlliz", lang)}</Link>
          <a href={`https://www.hangulart.com/pulche${lang === "ko" ? "" : "?en"}`} style={{ textDecoration: "none" }}>{tr("nav.pulche", lang)}</a>
          <Link href={stay(here, "/propose")} style={{ fontWeight: 700 }}>{tr("nav.propose", lang)}</Link>
          <a href="https://myhangulname.com" target="_blank" rel="noopener" style={{ textDecoration: "none" }}>myhangulname.com ↗</a>
          <a href="https://hangulart.com" target="_blank" rel="noopener" style={{ textDecoration: "none" }}>hangulart.com ↗</a>
          <Link href={stay(here, "/wehome")} style={{ textDecoration: "none" }}>{tr("nav.wehome", lang)}</Link>
          <a href="https://wehome.me" target="_blank" rel="noopener" style={{ textDecoration: "none" }}>wehome.me ↗</a>
        </nav>
      </div>
      <div className="container" style={{ marginTop: 20, fontSize: "0.8rem" }}>
        © {2026} 조산구 (Josanku) · 『한글정음』 · 『HANGUL, The Cosmic Philosophy』
      </div>
      <div className="container" style={{ marginTop: 8, fontSize: "0.9rem" }}><Signature /></div>
    </footer>
  );
}
