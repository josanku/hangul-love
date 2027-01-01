"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { BOOK_FILMS } from "@/lib/bookFilms";
import { BOOK_INDEX, INDEX_PARTS, type IndexItem, type IndexSection } from "@/lib/bookIndex";
import { pageSrc } from "@/lib/bookPages";

const read = (l: "ko" | "en", page: number) => `/book/read/${l}?page=${page}`;
const flat = (s: string) => s.normalize("NFC").toLowerCase().replace(/\s+/g, "");

/** Every heading, table and picture of the book, each opening its own page. */
export default function ContentsIndex() {
  const { ko, tt } = useLang();
  const [query, setQuery] = useState("");
  const q = flat(query);
  const mine = ko ? "ko" : "en";

  const has = (pair: readonly [string, string, ...unknown[]]) => flat(pair[0]).includes(q) || flat(pair[1]).includes(q);
  // A matching section or group title keeps everything under it.
  const sections = BOOK_INDEX.map((s) => {
    if (!q || has(s.title)) return s;
    const groups = s.groups
      .map((g) => (g.title && has(g.title) ? g : { ...g, items: g.items.filter(has) }))
      .filter((g) => g.items.length);
    return { ...s, groups };
  }).filter((s) => s.groups.length);
  const count = sections.reduce((n, s) => n + s.groups.reduce((m, g) => m + g.items.length, 0), 0);

  const pageOf = (l: "ko" | "en", n: number) => (l === "ko" ? tt(`한글판 ${n}쪽`, `Korean p.${n}`) : tt(`영문판 ${n}쪽`, `English p.${n}`));

  const row = (it: IndexItem, thumbs?: boolean) => {
    const [koT, enT, koP, enP, kind] = it;
    const title = tt(koT, enT);
    const l = (ko ? koP : enP) ? mine : ko ? "en" : "ko";
    const page = l === "ko" ? koP : enP;
    const other = l === "ko" ? "en" : "ko";
    const otherPage = l === mine ? (other === "ko" ? koP : enP) : 0;
    return (
      <li key={`${koP}-${enP}-${koT}`} className={kind === "sub" ? "bx-sub" : undefined}>
        <Link href={read(l, page)} className="bx-main" prefetch={false}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {thumbs && <img src={pageSrc(l, page)} alt="" loading="lazy" />}
          <span className="bx-t">{title}{kind === "fig" && <small>{tt("그림·표", "chart")}</small>}</span>
          <span className="bx-p">{l === mine ? page : pageOf(l, page)}</span>
        </Link>
        {otherPage > 0 && (
          <Link href={read(other, otherPage)} className="bx-o" prefetch={false} title={pageOf(other, otherPage)} aria-label={`${title}, ${pageOf(other, otherPage)}`}>
            {other === "en" ? "EN" : "한글"} {otherPage}
          </Link>
        )}
      </li>
    );
  };

  const section = (s: IndexSection) => (
    <section key={s.slug} id={s.slug} className="bx-sec">
      <div className="bx-head">
        <h3 className="serif"><Link href={read(mine, s.start[ko ? 0 : 1])} prefetch={false}>{tt(s.title[0], s.title[1])}</Link></h3>
        <span>
          {BOOK_FILMS[s.slug] && <Link href={`/book/${s.slug}#film`} className="btn btn-ghost">▶ {tt("영상", "Film")}</Link>}
          <Link href={`/book/${s.slug}`} className="btn btn-ghost">{tt("글로 읽기", "Read as text")}</Link>
        </span>
      </div>
      {s.groups.map((g, i) => (
        <div key={i}>
          {g.title && <h4>{tt(g.title[0], g.title[1])}</h4>}
          <ul className={s.thumbs ? "bx-thumbs" : "bx-list"}>{g.items.map((it) => row(it, s.thumbs))}</ul>
        </div>
      ))}
    </section>
  );

  return (
    <div className="container bx" style={{ paddingTop: 40, paddingBottom: 8 }}>
      <p style={{ margin: "0 0 8px" }}><Link href="/book" style={{ color: "var(--ink-soft)", textDecoration: "none", fontWeight: 600 }}>← {tt("책", "Books")}</Link></p>
      <h1 className="serif" style={{ fontSize: "2.2rem", fontWeight: 800, margin: "0 0 8px" }}>{tt("한글정음 전체 차례", "HANGUL, full contents")}</h1>
      <p style={{ color: "var(--ink-soft)", margin: "0 0 18px", maxWidth: 640, wordBreak: "keep-all" }}>
        {tt("본문부터 부록까지 작은 제목, 표, 그림을 모두 담았습니다. 제목을 누르면 책의 그 쪽이 열립니다. 오른쪽 EN은 영문판의 같은 내용입니다.",
          "Every heading, table and picture, from the main text to the appendix. Tap a title to open that page of the book. The link on the right opens the same part of the Korean edition.")}
      </p>

      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} className="bx-find"
        placeholder={tt("차례에서 찾기 (예: 오징어, 받침, 계절)", "Find in contents (e.g. Squid, color, season)")}
        aria-label={tt("차례에서 찾기", "Find in contents")} />
      {q ? (
        <p role="status" style={{ color: "var(--ink-soft)", margin: "10px 0 0" }}>
          {count ? tt(`${count}개를 찾았습니다.`, `${count} found.`) : tt("차례에는 없습니다.", "Nothing in the contents.")}{" "}
          <Link href="/search" style={{ color: "var(--accent)" }}>{tt("본문 전체에서 찾기", "Search the full text")} →</Link>
        </p>
      ) : (
        <nav className="bx-jump" aria-label={tt("차례 바로 가기", "Jump to a part")}>
          {BOOK_INDEX.map((s) => <a key={s.slug} href={`#${s.slug}`}>{tt(s.title[0], s.title[1])}</a>)}
        </nav>
      )}

      {INDEX_PARTS.map(([part, koT, enT]) => {
        const list = sections.filter((s) => s.part === part);
        return list.length > 0 && (
          <div key={part} className="bx-part">
            <h2 className="serif">{tt(koT, enT)}</h2>
            {list.map(section)}
          </div>
        );
      })}
    </div>
  );
}
