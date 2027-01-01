"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { meaningOf } from "./meaning";
import { download, isApple } from "./photo";
import { hit, toolReady, type FilmFile, type Look } from "./themes";

/**
 * Films one browser can make in a day. Everything is drawn on the visitor's own device, so films cost us nothing;
 * the number only keeps it reasonable. Members of Wehome are to have no limit once their sign-in can be checked:
 * give `dailyLimit` that answer.
 */
const FREE_A_DAY = 10;
const dailyLimit = () => FREE_A_DAY;

const KEY = "hl.films", today = () => new Date().toLocaleDateString("sv");
const made = () => { try { const [d, n] = (localStorage.getItem(KEY) ?? "").split("|"); return d === today() ? Number(n) || 0 : 0; } catch { return 0; } };
const add = () => { try { localStorage.setItem(KEY, `${today()}|${made() + 1}`); } catch {} };

/** Makes the film as soon as it opens, then offers it to save or share. Without `looks` it uses what is in the tool now. */
export default function FilmDialog({ looks, fans, onClose }: { looks?: Look[]; /** Written to an artist: leave the company's tag out. */ fans?: boolean; onClose: () => void }) {
  const { ko, tt } = useLang();
  const box = useRef<HTMLDialogElement>(null);
  const [done, setDone] = useState(0);
  const [film, setFilm] = useState<(FilmFile & { url: string; file: File; sheet: boolean }) | null>(null);
  const [failed, setFailed] = useState<"" | "limit" | "failed">("");
  const [said, setSaid] = useState("");
  const say = useRef(tt);
  useEffect(() => { say.current = tt; });

  useEffect(() => {
    const d = box.current;
    if (d && !d.open) d.showModal();
  }, []);

  useEffect(() => {
    const stop = new AbortController();
    let url = "";
    (async () => {
      if (made() >= dailyLimit()) return setFailed("limit");
      try {
        const t = await toolReady();
        if (stop.signal.aborted) return;
        if (!t) return setFailed("failed");
        const caps = ko ? [] : (looks ?? [{ text: t.text() }]).map((l) => { const en = meaningOf(l.text); return en ? say.current("", en) : ""; });
        const tags = fans ? "@josanku #토틀리즈 #TOTLLIZ #artgraphy #hangulart #glism" : undefined;
        const f = await t.film({ looks, caps, by: tags, tick: setDone, stop: stop.signal });
        if (stop.signal.aborted) return;
        add();
        hit("film");
        url = URL.createObjectURL(f.blob);
        const file = new File([f.blob], f.name, { type: f.blob.type });
        setFilm({ ...f, url, file, sheet: matchMedia("(pointer: coarse)").matches && !!navigator.canShare?.({ files: [file] }) });
      } catch {
        if (!stop.signal.aborted) setFailed("failed");
      }
    })();
    return () => { stop.abort(); if (url) URL.revokeObjectURL(url); };
  }, [looks, fans, ko]);

  const keep = () => {
    if (!film) return;
    download(film.file);
    setSaid(tt("동영상을 저장했습니다.", "Video saved."));
  };
  const share = async () => {
    if (!film) return;
    hit("save_film");
    try { await navigator.share({ files: [film.file] }); } catch (e) { if ((e as Error).name !== "AbortError") keep(); }
  };
  // iPhone puts downloads in Files. Its system sheet has "Save Video", which goes to the photos.
  const save = () => {
    if (film?.sheet && isApple()) return share();
    hit("save_film");
    keep();
  };

  return (
    <dialog ref={box} onClose={onClose} aria-labelledby="film-title"
      style={{ margin: "auto", width: "min(420px, calc(100vw - 24px))", maxHeight: "94dvh", overflow: "auto", border: "1px solid var(--line)", borderRadius: 16, padding: 18, background: "var(--paper)", color: "var(--ink)" }}>
      <h2 id="film-title" style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0 0 10px" }}>{tt("동영상 만들기", "Make a video")}</h2>
      {failed === "limit" && <p>{tt("오늘 만들 수 있는 동영상 {n}편을 모두 만들었습니다. 내일 다시 만들어 주세요.", "You have made all {n} videos for today. Please come back tomorrow.", { n: dailyLimit() })}</p>}
      {failed === "failed" && <p>{tt("동영상을 만들지 못했습니다. 크롬이나 사파리 새 판에서 다시 해 보세요.", "The video could not be made. Try again in an up-to-date Chrome or Safari.")}</p>}
      {!failed && !film && (
        <>
          <p style={{ margin: "0 0 10px" }}>{tt("글자를 움직여 동영상을 만들고 있습니다.", "Setting the letters in motion.")}</p>
          <progress value={done} max={1} aria-label={tt("동영상 만들기", "Make a video")} style={{ width: "100%", height: 14, accentColor: "var(--accent)" }} />
        </>
      )}
      {film && (
        <>
          <video src={film.url} controls playsInline autoPlay style={{ display: "block", width: "auto", maxWidth: "100%", height: "min(56dvh, 620px)", aspectRatio: "9 / 16", margin: "0 auto 12px", borderRadius: 10, border: "1px solid var(--line)", background: "#fff" }} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {film.sheet && <button type="button" className="btn btn-primary" onClick={share}>{tt("동영상 공유", "Share video")}</button>}
            <button type="button" className={`btn ${film.sheet ? "btn-ghost" : "btn-primary"}`} onClick={save}>{tt("동영상 저장", "Save video")}</button>
          </div>
          <p style={{ margin: "10px 0 0", fontSize: "0.92rem", color: "var(--ink-soft)" }}>
            {film.sheet
              ? tt("공유를 누르면 인스타그램이나 카카오톡으로 보내거나 사진 앱에 저장할 수 있습니다.", "Share sends it to Instagram and other apps, or saves it to your photos.")
              : tt("릴스, 쇼츠, 틱톡에 올리기 좋은 세로 영상입니다.", "A vertical video for Reels, Shorts and TikTok.")}
            {film.mute && ` ${tt("이 브라우저에서는 소리 없이 만들어졌습니다.", "This browser made it without sound.")}`}
            {film.name.endsWith("webm") && ` ${tt("이 브라우저의 파일 형식(webm)은 올릴 수 없는 곳이 있습니다.", "Some apps do not accept this browser's file type (webm).")}`}
          </p>
        </>
      )}
      <p role="status" style={{ minHeight: "1.5em", margin: "6px 0" }}>{said}</p>
      <button type="button" className="btn btn-ghost" onClick={() => box.current?.close()}>{tt("닫기", "Close")}</button>
    </dialog>
  );
}
