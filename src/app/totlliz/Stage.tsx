"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import FullFrame from "./FullFrame";
import PostDialog, { type Draft } from "./PostDialog";
import ShareDialog, { type Work } from "./ShareDialog";

/** The writing tool with its sharing and posting windows. `gift` is the friend's name while a gift is on screen. */
export default function Stage({ gift }: { gift?: string }) {
  const ko = useLang().lang === "ko";
  const [draft, setDraft] = useState<Draft | null>(null);
  const [work, setWork] = useState<Work | null>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== location.origin) return;
      if (e.data?.totlliz === "post") setDraft({ s: e.data.s, img: e.data.img });
      if (e.data?.totlliz === "sns") setWork(e.data);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <section id="try" style={{ scrollMarginTop: 60 }}>
      <FullFrame src="/totlliz/tool.html" title={ko ? "토틀리즈 한글 써 보기" : "Try TOTL LIZ"} minHeight={1600} />
      {work && <ShareDialog work={work} gift={gift} onClose={() => setWork(null)} />}
      {draft && <PostDialog draft={draft} onClose={() => setDraft(null)} />}
    </section>
  );
}
