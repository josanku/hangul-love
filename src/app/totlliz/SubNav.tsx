"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stay } from "@/lib/enPath";
import { useLang } from "@/lib/i18n";
import { THEMES, type Theme } from "./themes";

const PAGES = [
  { id: "tool", href: "/totlliz", ko: "써 보기", en: "Try it" },
  { id: "one", href: "/totlliz/one", ko: "한 글자, 여러 모습", en: "One letter, many looks" },
  { id: "samples", href: "/totlliz/samples#list", ko: "글꼴과 모양 보기", en: "Fonts and styles" },
  { id: "gallery", href: "/totlliz/gallery", ko: "모두의 글자", en: "Everyone's letters" },
  { id: "films", href: "/totlliz/films", ko: "영상", en: "Films" },
  { id: "about", href: "/totlliz/about", ko: "소개", en: "About" },
] as const;

const small = { padding: "5px 0", textDecoration: "none" } as const;

/** Moves between the TOTL LIZ pages: what to write in the first row, everything else smaller in the second. */
export default function SubNav({ here }: { here?: (typeof PAGES)[number]["id"] | Theme }) {
  const { tt } = useLang();
  const at = usePathname() ?? "/";
  const [tool, ...rest] = PAGES;
  const row = { display: "flex", flexWrap: "wrap", alignItems: "center" } as const;
  return (
    <nav className="container" aria-label={tt("토틀리즈 한글", "TOTL LIZ")} style={{ padding: "12px 20px 10px" }}>
      <div style={{ ...row, gap: "clamp(4px, 1vw, 8px)", fontSize: "clamp(0.82rem, 2.4vw, 0.98rem)" }}>
        {[tool, ...THEMES].map((p) => (
          <Link key={p.id} href={stay(at, p.href)} aria-current={p.id === here ? "page" : undefined} className="btn btn-ghost"
            style={{ padding: "0.45em clamp(0.52em, 1.8vw, 0.95em)", fontSize: "inherit", borderColor: p.id === here ? "var(--ink)" : undefined }}>
            {tt(p.ko, p.en)}
          </Link>
        ))}
      </div>
      <div style={{ ...row, columnGap: 16, marginTop: 4, fontSize: "0.84rem" }}>
        {rest.map((p) => (
          <Link key={p.id} href={stay(at, p.href)} aria-current={p.id === here ? "page" : undefined} style={{ ...small, fontWeight: p.id === here ? 700 : 400, color: p.id === here ? "var(--ink)" : "var(--ink-soft)" }}>
            {tt(p.ko, p.en)}
          </Link>
        ))}
        {here === "tool" && <a href="#comments" style={{ ...small, color: "var(--ink-soft)" }}>{tt("댓글", "Comments")}</a>}
      </div>
    </nav>
  );
}
