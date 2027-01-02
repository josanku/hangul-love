"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { front59, stay } from "@/lib/enPath";
import { LANGS, useLang, tr, type Lang } from "@/lib/i18n";

const LINKS = [
  { href: "/book", key: "nav.book" },
  { href: "/jeongeum", key: "nav.jeongeum" },
  { href: "/learn", key: "nav.learn" },
  { href: "/59", key: "nav.59" },
  { href: "/ime", key: "nav.ime" },
  { href: "/art", key: "nav.art" },
  { href: "/totlliz", key: "nav.totlliz" },
  { href: "https://www.hangulart.com/pulche", key: "nav.pulche" },
  { href: "/name", key: "nav.name" },
  { href: "/search", key: "nav.search" },
  { href: "/about", key: "nav.about" },
];

export default function Nav() {
  const { lang, setLang, tt } = useLang();
  const [open, setOpen] = useState(false);
  const here = usePathname() ?? "/";
  const short = ["ko", "ja", "zh"].includes(lang);
  const wide = lang === "ko" ? 1180 : lang === "zh" ? 1220 : lang === "ja" ? 1300 : lang === "en" ? 1430 : 1500; // the menu's words are longer in the other languages

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: "blur(8px)",
        background: "color-mix(in srgb, var(--paper) 82%, transparent)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", height: 60, gap: 16, maxWidth: short ? 1240 : 1500 }}
      >
        <Link
          href={stay(here, "/")}
          onClick={() => setOpen(false)}
          style={{ textDecoration: "none", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.01em", whiteSpace: "nowrap", flexShrink: 0, display: "flex", alignItems: "center", gap: 8 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/hasattang.svg" alt="" width={30} height={30} style={{ display: "block" }} />
          <span>
            <span style={{ color: "var(--red)" }}>한글</span>
            <span style={{ color: "var(--blue)" }}>.love</span>
          </span>
        </Link>

        <nav
          style={{
            display: open ? "flex" : "none",
            position: open ? "absolute" : "static",
            top: 60,
            left: 0,
            right: 0,
            flexDirection: open ? "column" : "row",
            gap: open ? 4 : ["fr", "ru"].includes(lang) ? 12 : 18,
            padding: open ? 12 : 0,
            background: open ? "var(--paper)" : "transparent",
            borderBottom: open ? "1px solid var(--line)" : "none",
          }}
          className="hl-nav"
        >
          {LINKS.map((l) => {
            const A = l.key === "nav.59" ? "a" : Link;
            return (
            <A
              key={l.href}
              href={l.key === "nav.59" ? front59(lang) : l.key === "nav.pulche" && lang !== "ko" ? `${l.href}?en` : stay(here, l.href)}
              onClick={() => setOpen(false)}
              style={{ textDecoration: "none", whiteSpace: "nowrap", fontWeight: 600, padding: open ? "8px 4px" : 0 }}
            >
              {tr(l.key, lang)}
            </A>
            );
          })}
        </nav>

        <div style={{ marginInlineStart: "auto", display: "flex", gap: 8, alignItems: "center" }}>
          <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} className="btn btn-ghost" aria-label={tt("언어", "Language")}
            style={{ padding: "0.35em 0.6em", fontSize: "0.85rem", maxWidth: 130, background: "var(--paper)", color: "var(--ink)" }}>
            {LANGS.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
          </select>
          <button
            onClick={() => setOpen((v) => !v)}
            className="btn btn-ghost hl-burger"
            style={{ padding: "0.35em 0.7em", display: "none" }}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: ${wide - 1}px) {
          .hl-nav { display: none; }
          .hl-burger { display: inline-flex !important; }
        }
        @media (min-width: ${wide}px) {
          .hl-nav { display: flex !important; position: static !important; flex-direction: row !important; }
        }
      `}</style>
    </header>
  );
}
