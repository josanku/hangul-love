"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Comments from "@/components/Comments";
import { stay } from "@/lib/enPath";
import { useLang } from "@/lib/i18n";
import { PARTS } from "@/lib/jeongeum";
import "./jeongeum.css";

export default function Part({ id }: { id: string }) {
  const { ko, tt } = useLang();
  const here = usePathname() ?? "/", i = ko ? 0 : 1;
  const n = PARTS.findIndex((p) => p.id === id), p = PARTS[n], before = PARTS[n - 1], after = PARTS[n + 1];
  if (!p) return null;
  return (
    <div className="container-narrow" lang={ko ? "ko" : "en"} style={{ paddingTop: 32, paddingBottom: 40 }}>
      <Link href={stay(here, "/jeongeum")} className="jg-back">{tt("한글정음 2.0 차례", "Hangul Jeongeum 2.0, contents")} · {n + 1}/{PARTS.length}</Link>
      <h1 className="serif jg-h">{p.t[i]}</h1>
      <p className="jg-lead">{p.s[i]}</p>
      <div className="jg-part"><div dangerouslySetInnerHTML={{ __html: p.body[i] }} /></div>
      <nav className="jg-nx" aria-label={tt("앞뒤 글", "Previous and next")}>
        {before ? <Link href={stay(here, `/jeongeum/${before.id}`)}><small>{tt("앞 글", "Previous")}</small>{before.t[i]}</Link> : <span />}
        {after ? <Link href={stay(here, `/jeongeum/${after.id}`)}><small>{tt("다음 글", "Next")}</small>{after.t[i]}</Link>
          : <Link href={stay(here, "/book")}><small>{tt("더 읽기", "Read on")}</small>{tt("책 『한글정음』", "The book")}</Link>}
      </nav>
      <Comments />
    </div>
  );
}
