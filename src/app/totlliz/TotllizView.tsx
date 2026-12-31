"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Comments from "@/components/Comments";
import LikeButton from "@/components/LikeButton";
import { useLang } from "@/lib/i18n";
import Gallery from "./Gallery";
import PostDialog, { type Draft } from "./PostDialog";

/** Same-origin static page shown at its full height, so only the outer page scrolls. */
function FullFrame({ src, title, minHeight }: { src: string; title: string; minHeight: number }) {
  const ref = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    let observer: ResizeObserver | undefined;
    const attach = () => {
      const body = frame.contentDocument?.body;
      if (!body || !body.childElementCount) return;
      observer?.disconnect();
      const fit = () => {
        frame.style.height = `${Math.ceil(body.getBoundingClientRect().height)}px`;
      };
      observer = new ResizeObserver(fit);
      observer.observe(body);
      fit();
    };
    frame.addEventListener("load", attach);
    attach(); // the frame may have loaded before hydration
    return () => {
      frame.removeEventListener("load", attach);
      observer?.disconnect();
    };
  }, []);

  return (
    <iframe
      ref={ref}
      src={src}
      title={title}
      allow="clipboard-write; web-share"
      style={{ display: "block", width: "100%", height: minHeight, border: "none", background: "#fff" }}
    />
  );
}

export default function TotllizView() {
  const { lang } = useLang();
  const ko = lang === "ko";
  const [draft, setDraft] = useState<Draft | null>(null);
  const [shared, setShared] = useState<string | null>(null); // short-link id of the shared picture on screen

  useEffect(() => {
    const id = new URLSearchParams(location.search).get("t");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (id && /^[2-9A-HJ-NP-Za-km-z]{6,12}$/.test(id) && location.hash.startsWith("#s=")) setShared(id);
  }, []);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== location.origin) return;
      if (e.data?.totlliz === "post") setDraft({ s: e.data.s, img: e.data.img });
      if (e.data?.totlliz === "own") setShared(null); // changed by the visitor: no longer the shared picture
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 10, padding: "14px 20px" }}>
        <a href="#try" className="btn btn-ghost">{ko ? "써 보기" : "Try it"}</a>
        <Link href="/totlliz/gallery" className="btn btn-ghost">{ko ? "모두의 글자" : "Everyone's letters"}</Link>
        <a href="#comments" className="btn btn-ghost">{ko ? "댓글" : "Comments"}</a>
        <a href="#intro" className="btn btn-ghost">{ko ? "토틀리즈 한글 소개" : "About TOTL LIZ"}</a>
      </div>
      {shared && (
        <div className="container" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, padding: "0 20px 14px" }}>
          <strong>{ko ? "공유받은 글자입니다. 마음에 드시나요?" : "Someone shared this with you. Like it?"}</strong>
          <LikeButton path={`/t/${shared}`} />
        </div>
      )}
      <section id="try" style={{ scrollMarginTop: 60 }}>
        <FullFrame src="/totlliz/tool.html" title={ko ? "토틀리즈 한글 써 보기" : "Try TOTL LIZ"} minHeight={1600} />
      </section>
      <section id="gallery" className="container" style={{ scrollMarginTop: 60, paddingTop: 36, paddingBottom: 40 }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 800, margin: "0 0 16px" }}>{ko ? "모두의 글자" : "Everyone's letters"}</h2>
        <Gallery limit={6} />
      </section>
      <section id="comments" className="container" style={{ scrollMarginTop: 60, paddingBottom: 48 }}>
        <Comments heading={ko ? "토틀리즈 댓글" : "Comments on TOTL LIZ"} placeholder={ko ? "토틀리즈 한글을 써 본 느낌을 남겨 주세요…" : "What do you think of TOTL LIZ?"} />
      </section>
      {draft && <PostDialog draft={draft} onClose={() => setDraft(null)} />}
      <section id="intro" style={{ scrollMarginTop: 60, borderTop: "1px solid var(--line)" }}>
        <FullFrame src="/totlliz/intro.html" title={ko ? "토틀리즈 한글 소개" : "About TOTL LIZ"} minHeight={2400} />
      </section>
    </>
  );
}
