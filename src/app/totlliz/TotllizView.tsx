"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === location.origin && e.data?.totlliz === "post") setDraft({ s: e.data.s, img: e.data.img });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: 10, padding: "14px 20px" }}>
        <a href="#try" className="btn btn-ghost">{ko ? "써 보기" : "Try it"}</a>
        <Link href="/totlliz/gallery" className="btn btn-ghost">{ko ? "모두의 글자" : "Everyone's letters"}</Link>
        <a href="#intro" className="btn btn-ghost">{ko ? "토틀리즈 한글 소개" : "About TOTL LIZ"}</a>
      </div>
      <section id="try" style={{ scrollMarginTop: 60 }}>
        <FullFrame src="/totlliz/tool.html" title={ko ? "토틀리즈 한글 써 보기" : "Try TOTL LIZ"} minHeight={1600} />
      </section>
      <section id="gallery" className="container" style={{ scrollMarginTop: 60, paddingTop: 36, paddingBottom: 40 }}>
        <h2 className="serif" style={{ fontSize: "1.6rem", fontWeight: 800, margin: "0 0 16px" }}>{ko ? "모두의 글자" : "Everyone's letters"}</h2>
        <Gallery limit={6} />
      </section>
      {draft && <PostDialog draft={draft} onClose={() => setDraft(null)} />}
      <section id="intro" style={{ scrollMarginTop: 60, borderTop: "1px solid var(--line)" }}>
        <FullFrame src="/totlliz/intro.html" title={ko ? "토틀리즈 한글 소개" : "About TOTL LIZ"} minHeight={2400} />
      </section>
    </>
  );
}
