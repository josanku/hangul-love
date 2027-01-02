"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { front59, stay } from "@/lib/enPath";
import { useLang } from "@/lib/i18n";
import { PARTS } from "@/lib/jeongeum";
import Community from "@/components/Community";
import Fig from "./Fig";

/** 한글정음 2.0: front page and contents. */
export default function Jeongeum() {
  const { ko, lang, tt } = useLang();
  const here = usePathname() ?? "/", k = ko ? 0 : 1;
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 40 }}>
      <h1 className="serif jg-h">{tt("한글정음 2.0", "Hangul Jeongeum 2.0")}</h1>
      <p className="jg-lead">{tt("훈민정음 해례본을 지금 세대에게 다시 썼습니다. 한자 풀이는 덜어 내고, 한글을 만든 원리만 남겼습니다.", "The 1446 book that explained Hangul, rewritten for today. The notes on Chinese characters are gone. What stays is how the letters were designed.")}</p>
      <p className="jg-go">
        <Link href={stay(here, `/jeongeum/${PARTS[0].slug}`)} className="btn btn-primary">{tt("처음부터 읽기", "Start reading")}</Link>
        <a href={front59(lang)} className="btn btn-ghost">{tt("59초로 먼저 보기", "See it in 59 seconds first")}</a>
        <Link href={stay(here, "/book")} className="btn btn-ghost">{tt("원래 책 『한글정음』", "The full book")}</Link>
      </p>
      <h2 className="serif jg-h2">{tt("차례", "Contents")}</h2>
      <ol className="jg-toc">
        {PARTS.map((p, i) => (
          <li key={p.slug}>
            <Link href={stay(here, `/jeongeum/${p.slug}`)}>
              <span className="jg-n">{i + 1}</span>
              <span className="jg-t"><strong>{p.title[k]}</strong><small>{p.gist[k]}</small></span>
              {p.fig && <Fig rows={p.fig.slice(0, 1)} k={k} small />}
            </Link>
          </li>
        ))}
      </ol>
      <p className="jg-by">{tt("글쓴이 조산구. 세종대왕의 훈민정음 해례본(1446)과 책 『한글정음』을 바탕으로 썼습니다.", "By Jo SanKu, based on the Hunminjeongeum Haerye (1446) and his book Hangul Jeongeum.")}</p>
      <Community title={tt("한글정음 2.0", "Hangul Jeongeum 2.0")} />
    </div>
  );
}
