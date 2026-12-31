"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Comments from "@/components/Comments";
import LikeButton from "@/components/LikeButton";
import { useLang } from "@/lib/i18n";
import FullFrame from "./FullFrame";
import Gallery from "./Gallery";
import PostDialog, { type Draft } from "./PostDialog";
import Promo from "./Promo";
import Rights from "./Rights";
import SubNav from "./SubNav";
import ShareDialog, { type Work } from "./ShareDialog";

export default function TotllizView() {
  const { lang } = useLang();
  const ko = lang === "ko";
  const [draft, setDraft] = useState<Draft | null>(null);
  const [work, setWork] = useState<Work | null>(null);
  const [shared, setShared] = useState<string | null>(null); // short-link id of the shared picture on screen

  const router = useRouter();
  useEffect(() => {
    if (location.hash === "#intro") router.replace("/totlliz/about"); // the introduction used to be on this page
  }, [router]);

  useEffect(() => {
    const id = new URLSearchParams(location.search).get("t");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (id && /^[2-9A-HJ-NP-Za-km-z]{6,12}$/.test(id) && location.hash.startsWith("#s=")) setShared(id);
  }, []);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== location.origin) return;
      if (e.data?.totlliz === "post") setDraft({ s: e.data.s, img: e.data.img });
      if (e.data?.totlliz === "sns") setWork(e.data);
      if (e.data?.totlliz === "own") setShared(null); // changed by the visitor: no longer the shared picture
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      <SubNav here="tool" />
      {shared && (
        <div className="container" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, padding: "0 20px 14px" }}>
          <strong>{ko ? "공유받은 글자입니다. 마음에 드시나요?" : "Someone shared this with you. Like it?"}</strong>
          <LikeButton path={`/t/${shared}`} />
        </div>
      )}
      <Promo />
      <section id="try" style={{ scrollMarginTop: 60 }}>
        <FullFrame src="/totlliz/tool.html" title={ko ? "토틀리즈 한글 써 보기" : "Try TOTL LIZ"} minHeight={1600} />
      </section>
      <section id="gallery" className="container" style={{ scrollMarginTop: 60, paddingTop: 36, paddingBottom: 40 }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 800, margin: "0 0 16px" }}>{ko ? "모두의 글자" : "Everyone's letters"}</h2>
        <Gallery limit={6} />
      </section>
      <section className="container" style={{ paddingBottom: 40 }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 800, margin: "0 0 8px" }}>{ko ? "토틀리즈 한글은" : "About TOTL LIZ"}</h2>
        <p style={{ margin: "0 0 14px", maxWidth: 680 }}>{ko ? "다양한 영문 글꼴의 대문자를 돌리고, 눕히고, 쌓아서 만든 한글 글꼴입니다. 영문 12자로 한글 닿홀소리를 모두 나타냅니다." : "A Hangul typeface made by turning, laying down and stacking capital letters from many English fonts. Twelve letters write every consonant and vowel."}</p>
        <Link href="/totlliz/about" className="btn btn-ghost">{ko ? "소개 보기" : "Read more"}</Link>
      </section>
      <section id="comments" className="container" style={{ scrollMarginTop: 60, paddingBottom: 48 }}>
        <Comments heading={ko ? "토틀리즈 댓글" : "Comments on TOTL LIZ"} placeholder={ko ? "토틀리즈 한글을 써 본 느낌을 남겨 주세요…" : "What do you think of TOTL LIZ?"} />
      </section>
      <Rights />
      {work && <ShareDialog work={work} onClose={() => setWork(null)} />}
      {draft && <PostDialog draft={draft} onClose={() => setDraft(null)} />}
    </>
  );
}
