"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Comments from "@/components/Comments";
import LikeButton from "@/components/LikeButton";
import { useLang } from "@/lib/i18n";
import Films from "./Films";
import Gallery from "./Gallery";
import Promo from "./Promo";
import Quiz from "./Quiz";
import Rights from "./Rights";
import Stage from "./Stage";
import SubNav from "./SubNav";

export default function TotllizView() {
  const { tt } = useLang();
  const [shared, setShared] = useState<string | null>(null); // short-link id of the shared picture on screen
  const [gift, setGift] = useState(false);

  const router = useRouter();
  useEffect(() => {
    if (location.hash === "#intro") router.replace("/totlliz/about"); // the introduction used to be on this page
    const go = new URLSearchParams(location.search).get("go"); // earlier links to the examples
    if (go === "gift") router.replace("/totlliz/name#gift");
    else if (go === "newyear" || go === "name" || go === "idol") router.replace(`/totlliz/${go}`);
  }, [router]);

  useEffect(() => {
    const q = new URLSearchParams(location.search), id = q.get("t");
    if (!id || !/^[2-9A-HJ-NP-Za-km-z]{6,12}$/.test(id) || !location.hash.startsWith("#s=")) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShared(id);
    setGift(q.has("g"));
  }, []);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== location.origin) return;
      if (e.data?.totlliz === "own") setShared(null); // changed by the visitor: no longer the shared picture
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      <h1 className="unseen">{tt("토틀리즈 한글: 영문 글자로 한글 쓰기", "TOTL LIZ: write Hangul with English letters")}</h1>
      <SubNav here="tool" />
      {shared && (
        <div className="container" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, padding: "0 20px 14px" }}>
          <strong>{gift ? (tt("친구가 보낸 한글 선물입니다.", "A friend sent you a gift in Hangul.")) : tt("공유받은 글자입니다. 마음에 드시나요?", "Someone shared this with you. Like it?")}</strong>
          <LikeButton path={`/t/${shared}`} />
          {gift && <Link href="/totlliz/name#gift" className="btn btn-primary" style={{ padding: "0.45em 1em" }}>{tt("나도 선물하기", "Send one too")}</Link>}
        </div>
      )}
      <Stage />
      <div style={{ paddingTop: 26 }}><Promo /></div>
      <section id="gallery" className="container" style={{ scrollMarginTop: 60, paddingTop: 36, paddingBottom: 40 }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 800, margin: "0 0 16px" }}>{tt("모두의 글자", "Everyone's letters")}</h2>
        <Gallery limit={6} />
      </section>
      <section className="container" style={{ paddingBottom: 40 }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 800, margin: "0 0 16px" }}>{tt("이 영어, 다 읽히나요?", "Can you read all five?")}</h2>
        <Quiz />
      </section>
      <section className="container" style={{ paddingBottom: 40 }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 800, margin: "0 0 16px" }}>{tt("짧은 영상으로 보기", "See it in short films")}</h2>
        <Films />
      </section>
      <section className="container" style={{ paddingBottom: 40 }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 800, margin: "0 0 8px" }}>{tt("토틀리즈 한글은", "About TOTL LIZ")}</h2>
        <p style={{ margin: "0 0 14px", maxWidth: 680 }}>{tt("다양한 영문 글꼴의 대문자를 돌리고, 눕히고, 쌓아서 만든 한글 글꼴입니다. 영문 12자로 한글 닿홀소리를 모두 나타냅니다.", "A Hangul typeface made by turning, laying down and stacking capital letters from many English fonts. Twelve letters write every consonant and vowel.")}</p>
        <Link href="/totlliz/about" className="btn btn-ghost">{tt("소개 보기", "Read more")}</Link>
      </section>
      <section id="comments" className="container" style={{ scrollMarginTop: 60, paddingBottom: 48 }}>
        <Comments heading={tt("토틀리즈 댓글", "Comments on TOTL LIZ")} placeholder={tt("토틀리즈 한글을 써 본 느낌을 남겨 주세요…", "What do you think of TOTL LIZ?")} />
      </section>
      <Rights />
    </>
  );
}
