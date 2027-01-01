"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { meaningOf } from "./meaning";
import { tool, toolReady, type Look } from "./themes";
import FilmDialog from "./FilmDialog";
import FullFrame from "./FullFrame";
import PostDialog, { type Draft } from "./PostDialog";
import ShareDialog, { type Work } from "./ShareDialog";
import { useMeans } from "./useMeans";

/** The writing tool with its sharing and posting windows. `gift` is the friend's name while a gift is on screen. */
export default function Stage({ gift, fans }: { gift?: string; fans?: boolean }) {
  const { tt } = useLang();
  const means = useMeans();
  const [text, setText] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [work, setWork] = useState<Work | null>(null);

  const [film, setFilm] = useState<{ looks?: Look[] } | null>(null);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== location.origin) return;
      if (e.data?.totlliz === "post") setDraft({ s: e.data.s, img: e.data.img });
      if (e.data?.totlliz === "text") setText(String(e.data.text));
      if (e.data?.totlliz === "sns") setWork(e.data);
      if (e.data?.totlliz === "film") setFilm({ looks: e.data.looks });
    };
    window.addEventListener("message", onMessage);
    toolReady().then((t) => t && setText(t.text())); // it may have spoken before we listened
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // What the words mean, under the picture, in the visitor's language
  const said = means(meaningOf(text));
  useEffect(() => { tool()?.mean(said); }, [said, text]);

  return (
    <section id="try" style={{ scrollMarginTop: 60 }}>
      <FullFrame src="/totlliz/tool.html" title={tt("토틀리즈 한글 써 보기", "Try TOTL LIZ")} minHeight={1600} />
      {work && <ShareDialog work={work} gift={gift} onClose={() => setWork(null)} />}
      {film && <FilmDialog looks={film.looks} fans={fans} onClose={() => setFilm(null)} />}
      {draft && <PostDialog draft={draft} onClose={() => setDraft(null)} />}
    </section>
  );
}
