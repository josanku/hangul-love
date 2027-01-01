"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stay } from "@/lib/enPath";
import { useLang } from "@/lib/i18n";

const PAGES = [
  { id: "tool", href: "/totlliz", ko: "써 보기", en: "Try it" },
  { id: "samples", href: "/totlliz/samples#list", ko: "글꼴과 모양 보기", en: "Fonts and styles" },
  { id: "scripts", href: "/totlliz/scripts", ko: "다른 문자로 써 보기", en: "In other scripts" },
  { id: "gallery", href: "/totlliz/gallery", ko: "모두의 글자", en: "Everyone's letters" },
  { id: "films", href: "/totlliz/films", ko: "영상", en: "Films" },
  { id: "about", href: "/totlliz/about", ko: "소개", en: "About" },
] as const;

const PAD = "0.45em clamp(0.75em, 2.6vw, 1.1em)"; // tighter on phones, so that the tool stays near the top

/** Moves between the TOTL LIZ pages. */
export default function SubNav({ here }: { here?: (typeof PAGES)[number]["id"] }) {
  const { tt } = useLang();
  const at = usePathname() ?? "/";
  return (
    <nav className="container" aria-label={tt("토틀리즈 한글", "TOTL LIZ")} style={{ display: "flex", flexWrap: "wrap", gap: "clamp(5px, 1.4vw, 8px)", padding: "14px 20px", fontSize: "clamp(0.86rem, 2.4vw, 1rem)" }}>
      {PAGES.map((p) => (
        <Link key={p.id} href={stay(at, p.href)} aria-current={p.id === here ? "page" : undefined} className="btn btn-ghost"
          style={{ padding: PAD, fontSize: "inherit", borderColor: p.id === here ? "var(--ink)" : undefined }}>
          {tt(p.ko, p.en)}
        </Link>
      ))}
      {here === "tool" && <a href="#comments" className="btn btn-ghost" style={{ padding: PAD, fontSize: "inherit" }}>{tt("댓글", "Comments")}</a>}
    </nav>
  );
}
