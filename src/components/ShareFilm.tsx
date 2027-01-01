"use client";

import { useEffect, useRef, useState } from "react";
import SnsLinks from "@/app/totlliz/SnsLinks";
import FilmTalk from "./FilmTalk";
import { useLang } from "@/lib/i18n";

type Props = {
  /** Address people will open, such as /totlliz/films/voice */
  path: string;
  title: string;
  /** The film file itself, for apps that take a video rather than a link */
  src: string;
  /** Second line and hashtags of the post. Left out, TOTL LIZ is introduced. */
  tail?: string;
};

const count = () => navigator.sendBeacon?.("/api/totlliz/event", JSON.stringify({ e: "share_sns", src: sessionStorage.getItem("hl.src") }));

/** Under a film: send its link or its file, like it, or say how it was. The film file is fetched only when the share box is opened on a phone. */
export default function ShareFilm(props: Props) {
  const { tt } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <button type="button" className="btn btn-ghost" aria-haspopup="dialog" aria-label={`${tt("공유하기", "Share")}: ${props.title}`} onClick={() => setOpen(true)} style={{ padding: "0.4em 1em", fontSize: "0.92rem" }}>
        {tt("공유하기", "Share")}
      </button>
      {open && <Box {...props} onClose={() => setOpen(false)} />}
      <FilmTalk src={props.src} title={props.title} />
    </div>
  );
}

function Box({ path, title, src, tail, onClose }: Props & { onClose: () => void }) {
  const { lang, tt } = useLang();
  const box = useRef<HTMLDialogElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [said, setSaid] = useState("");
  // Phones only: a film can be handed straight to Instagram, KakaoTalk and others.
  const [sheet, setSheet] = useState(() => matchMedia("(pointer: coarse)").matches && !!navigator.canShare);
  const [page, spot] = path.split("#");
  const url = `https://hangul.love${page}${lang === "ko" ? "" : `${page.includes("?") ? "&" : "?"}lang=en`}${spot ? `#${spot}` : ""}`;
  const name = src.split("/").pop()!;

  useEffect(() => {
    const d = box.current;
    if (d && !d.open) d.showModal();
  }, []);

  // The share sheet opens only right after a press, so the file has to be ready before it.
  useEffect(() => {
    if (!sheet) return;
    const stop = new AbortController();
    fetch(src, { signal: stop.signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((b) => {
        const f = new File([b], name, { type: "video/mp4" });
        if (navigator.canShare({ files: [f] })) setFile(f); else setSheet(false);
      })
      .catch(() => { if (!stop.signal.aborted) setSheet(false); });
    return () => stop.abort();
  }, [sheet, src, name]);

  const send = async () => {
    if (!file) return;
    count();
    try { await navigator.share({ files: [file] }); }
    catch (e) { if ((e as Error).name !== "AbortError") setSheet(false); }
  };

  return (
    <dialog ref={box} onClose={onClose} aria-label={tt("영상 공유하기", "Share this film")}
      style={{ margin: "auto", width: "min(560px, calc(100vw - 24px))", maxHeight: "92dvh", overflow: "auto", border: "1px solid var(--line)", borderRadius: 16, padding: 20, background: "var(--paper)", color: "var(--ink)" }}>
      <h2 style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0 0 4px" }}>{tt("영상 공유하기", "Share this film")}</h2>
      <p style={{ margin: "0 0 14px", color: "var(--ink-soft)", wordBreak: "keep-all" }}>{title}</p>
      <p style={{ margin: "0 0 8px", fontWeight: 700 }}>{tt("링크로 보내기", "Send a link")}</p>
      <SnsLinks url={url} words={title} tail={tail} />
      <p style={{ margin: "18px 0 8px", fontWeight: 700 }}>{tt("영상 파일로 올리기", "Post the film itself")}</p>
      {sheet ? (
        <button type="button" className="btn btn-primary" disabled={!file} style={{ opacity: file ? 1 : 0.5 }} onClick={send}>{file ? tt("인스타그램·카카오톡 등으로 보내기", "Send to Instagram and other apps") : tt("영상을 준비하고 있습니다…", "Getting the film ready…")}</button>
      ) : (
        <a href={src} download={name} className="btn btn-primary" onClick={() => { count(); setSaid(tt("영상을 저장했습니다. 릴스나 쇼츠에 올려 보세요.", "Film saved. Post it as a Reel or a Short.")); }}>{tt("영상 저장", "Save the film")}</a>
      )}
      <p role="status" style={{ minHeight: "1.5em", margin: "8px 0" }}>{said}</p>
      <button type="button" className="btn btn-ghost" onClick={() => box.current?.close()}>{tt("닫기", "Close")}</button>
    </dialog>
  );
}
