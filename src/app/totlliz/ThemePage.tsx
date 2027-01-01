"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { THEMES, hit, type Theme } from "./themes";
import Rights from "./Rights";
import Stage from "./Stage";
import SubNav from "./SubNav";
import { pill } from "./ui";

/** Frame of a theme page: links to the other themes, its own examples, then the tool. */
export default function ThemePage({ id, title, lead, gift, children }: { id: Theme; title: string; lead: string; gift?: string; children: ReactNode }) {
  const { tt } = useLang();
  useEffect(() => { hit(`page_${id}`); }, [id]);
  return (
    <>
      <SubNav />
      <nav className="container" aria-label={tt("주제", "Themes")} style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingBottom: 6 }}>
        {THEMES.map((x) => (
          <Link key={x.id} href={x.href} aria-current={x.id === id ? "page" : undefined} className={`btn ${x.id === id ? "btn-primary" : "btn-ghost"}`} style={pill}>{tt(x.ko, x.en)}</Link>
        ))}
      </nav>
      <div className="container" style={{ paddingTop: 18, paddingBottom: 24 }}>
        <h1 className="serif" style={{ fontSize: "clamp(1.7rem, 5vw, 2.3rem)", fontWeight: 800, lineHeight: 1.25, margin: "0 0 6px", wordBreak: "keep-all" }}>{title}</h1>
        <p style={{ margin: "0 0 18px", maxWidth: 680, color: "var(--ink-soft)" }}>{lead}</p>
        {children}
      </div>
      <Stage gift={gift} fans={id === "idol"} />
      <Rights />
    </>
  );
}
