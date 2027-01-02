"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { front59, stay } from "@/lib/enPath";
import { useLang } from "@/lib/i18n";
import { PARTS } from "@/lib/jeongeum";
import "./jeongeum.css";

/** Contents of 한글정음 2.0. */
export default function View() {
  const { ko, lang, tt } = useLang();
  const here = usePathname() ?? "/", i = ko ? 0 : 1;
  return (
    <div className="container-narrow" lang={ko ? "ko" : "en"} style={{ paddingTop: 36, paddingBottom: 48 }}>
      <h1 className="serif jg-h">{tt("한글정음 2.0", "Hangul Jeongeum 2.0")}</h1>
      <p className="jg-lead">{tt("훈민정음 해례본을 지금 세대에게 다시 썼습니다. 한자 풀이는 덜어 내고, 한글을 만든 원리만 남겼습니다.", "The 1446 book that explained Hangul, rewritten for today. What stays is how the letters were designed.")}</p>
      <div className="jg-go">
        <Link href={stay(here, `/jeongeum/${PARTS[0].id}`)} className="btn btn-primary">{tt("처음부터 읽기", "Start reading")}</Link>
        <a href={front59(lang)} className="btn btn-ghost">{tt("59초에 먼저 보기", "See it in 59 seconds")}</a>
      </div>
      {[0, 2].map((part) => (
        <section key={part}>
          {part > 0 && <h2 className="serif jg-h2">{tt("더 알아보기", "More to discover")}</h2>}
          {part > 0 && <p className="jg-lead">{tt("책의 보탬에서 고른 일곱 가지 이야기입니다.", "Seven stories from the book's appendix.")}</p>}
          <ol className="jg-toc">
            {PARTS.map((p, n) => (p.part ?? 0) === part && (
              <li key={p.id}>
                <Link href={stay(here, `/jeongeum/${p.id}`)}>
                  <span className="jg-n">{n + 1}</span>
                  <span className="jg-t"><strong>{p.t[i]}</strong><small>{p.s[i]}</small></span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <p className="jg-by">{tt("글 조산구. 바탕이 된 책은 『한글정음』입니다.", "Written by Jo SanKu, from his book HANGUL, The Cosmic Philosophy.")} <Link href={stay(here, "/book")}>{tt("책 읽기", "Read the book")}</Link></p>
    </div>
  );
}
