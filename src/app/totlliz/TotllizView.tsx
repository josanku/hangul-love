"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/lib/i18n";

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

  return (
    <>
      <div className="container" style={{ display: "flex", gap: 10, padding: "14px 20px" }}>
        <a href="#try" className="btn btn-ghost">{ko ? "써 보기" : "Try it"}</a>
        <a href="#intro" className="btn btn-ghost">{ko ? "토틀리즈 한글 소개" : "About TOTL LIZ"}</a>
      </div>
      <section id="try" style={{ scrollMarginTop: 60 }}>
        <FullFrame src="/totlliz/tool.html" title={ko ? "토틀리즈 한글 써 보기" : "Try TOTL LIZ"} minHeight={1600} />
      </section>
      <section id="intro" style={{ scrollMarginTop: 60, borderTop: "1px solid var(--line)" }}>
        <FullFrame src="/totlliz/intro.html" title={ko ? "토틀리즈 한글 소개" : "About TOTL LIZ"} minHeight={2400} />
      </section>
    </>
  );
}
