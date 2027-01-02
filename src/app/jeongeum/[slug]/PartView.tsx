"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { front59, stay } from "@/lib/enPath";
import { useLang } from "@/lib/i18n";
import { PARTS, partOf } from "@/lib/jeongeum";
import Community from "@/components/Community";
import Fig from "../Fig";

export default function PartView({ slug }: { slug: string }) {
  const { ko, lang, tt } = useLang();
  const here = usePathname() ?? "/", k = ko ? 0 : 1, p = partOf(slug)!, n = PARTS.indexOf(p), prev = PARTS[n - 1], next = PARTS[n + 1];
  const to = (s: string) => stay(here, `/jeongeum/${s}`);
  return (
    <article className="container-narrow jg-part">
      <p><Link href={stay(here, "/jeongeum")} className="jg-back">← {tt("한글정음 2.0 차례", "Jeongeum 2.0 contents")}</Link></p>
      <h1 className="serif jg-h">{p.title[k]}</h1>
      <p className="jg-lead">{p.gist[k]}</p>
      {p.body.map((t, i) => <div key={i}><p>{t[k]}</p>{!i && p.fig && <Fig rows={p.fig} k={k} />}</div>)}
      <p className="jg-go">
        {p.play && <a href={front59(lang) + (p.play[0] && `#${p.play[0]}`)} className="btn btn-primary">{p.play[1][k]}</a>}
        <Link href={stay(here, `/book/${p.from}`)} className="btn btn-ghost">{tt("『한글정음』에서 더 읽기", "More in the full book")}</Link>
      </p>
      <nav className="jg-nx" aria-label={tt("앞뒤 글", "Previous and next")}>
        {prev ? <Link href={to(prev.slug)}><small>{tt("앞", "Previous")}</small>{prev.title[k]}</Link> : <span />}
        {next && <Link href={to(next.slug)}><small>{tt("다음", "Next")}</small>{next.title[k]}</Link>}
      </nav>
      <Community title={p.title[k]} />
    </article>
  );
}
