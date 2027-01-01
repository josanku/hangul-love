"use client";

import { useEffect, useId, useState } from "react";
import { filmId, NOTE_MAX, TAG, TAGS, type Tag } from "@/lib/filmTalk";
import { useLang } from "@/lib/i18n";

// One request for the whole page, however many films it shows.
let asked: Promise<Record<string, number>> | null = null;
const likesOf = () => (asked ??= fetch("/api/film").then((r) => r.json()).then((d) => d.likes ?? {}).catch(() => ({})));
const send = (body: object) => fetch("/api/film", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const small = { padding: "0.4em 1em", fontSize: "0.92rem" } as const;

/** Under a film: a like, and a short answer that only the maker reads. ShareFilm brings it, so every film has it. */
export default function FilmTalk({ src, title }: { src: string; title: string }) {
  const { lang, tt } = useLang();
  const film = filmId(src), key = `hl.film.${film}`, box = useId();
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [open, setOpen] = useState(false);
  const [tags, setTags] = useState<Tag[]>([]);
  const [text, setText] = useState("");
  const [state, setState] = useState<"" | "busy" | "sent" | "many" | "failed">("");

  useEffect(() => {
    let on = true;
    likesOf().then((d) => {
      if (!on) return;
      setLikes(d[film] ?? 0);
      try { setLiked(localStorage.getItem(key) === "1"); } catch {}
    });
    return () => { on = false; };
  }, [film, key]);

  const like = () => {
    if (liked) return;
    setLiked(true);
    setLikes((n) => n + 1);
    try { localStorage.setItem(key, "1"); } catch {}
    send({ film: src, like: true }).catch(() => {});
  };
  const say = async () => {
    setState("busy");
    const r = await send({ film: src, tags, text, lang }).catch(() => null);
    setState(r?.ok ? "sent" : r?.status === 429 ? "many" : "failed");
    if (r?.ok) { setTags([]); setText(""); }
  };

  return (
    <>
      <button type="button" className="btn btn-ghost" aria-pressed={liked} aria-label={`${tt("좋아요", "Like")}: ${title}`} onClick={like} style={{ ...small, color: liked ? "var(--red)" : undefined, borderColor: liked ? "var(--red)" : undefined }}>{liked ? "♥" : "♡"}{likes > 0 && ` ${likes}`}</button>
      <button type="button" className="btn btn-ghost" aria-expanded={open} aria-controls={box} aria-label={`${tt("의견 남기기", "Your thoughts")}: ${title}`} onClick={() => { setOpen((v) => !v); setState(""); }} style={small}>{tt("의견 남기기", "Your thoughts")}</button>
      <div id={box} hidden={!open} style={{ flexBasis: "100%", minWidth: 0 }}>
        {open && state !== "sent" && (
          <form onSubmit={(e) => { e.preventDefault(); say(); }} style={{ border: "1px solid var(--line)", borderRadius: 12, padding: 12 }}>
            <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
              <legend style={{ fontWeight: 700, marginBottom: 8, padding: 0 }}>{tt("이 영상 어땠나요?", "How was this film?")}</legend>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {TAGS.map((t) => {
                  const on = tags.includes(t);
                  return <button key={t} type="button" aria-pressed={on} className={`btn ${on ? "btn-primary" : "btn-ghost"}`} style={{ ...small, padding: "0.35em 0.8em" }} onClick={() => setTags((a) => (on ? a.filter((x) => x !== t) : [...a, t]))}>{tt(...TAG[t].say)}</button>;
                })}
              </div>
            </fieldset>
            <label style={{ display: "block", margin: "12px 0 4px", fontSize: "0.92rem" }} htmlFor={`${box}t`}>{tt("한 줄 의견", "One line for us")}</label>
            <input id={`${box}t`} value={text} onChange={(e) => setText(e.target.value)} maxLength={NOTE_MAX} autoComplete="off" style={{ width: "100%", font: "inherit", padding: "0.5em 0.7em", borderRadius: 10, border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink)" }} />
            <p style={{ margin: "6px 0 10px", fontSize: "0.85rem", color: "var(--ink-soft)" }}>{tt("만든 사람만 봅니다. 이름이나 연락처는 쓰지 마세요.", "Only the maker reads this. Please leave out names and contact details.")}</p>
            <button className="btn btn-primary" disabled={state === "busy" || (!tags.length && !text.trim())} style={{ ...small, opacity: tags.length || text.trim() ? 1 : 0.5 }}>{tt("보내기", "Send")}</button>
          </form>
        )}
        <p role="status" style={{ margin: state ? "8px 0 0" : 0, fontSize: "0.92rem" }}>
          {state === "sent" && tt("고맙습니다. 다음 영상을 고칠 때 살피겠습니다.", "Thank you. We will use this to improve the films.")}
          {state === "many" && tt("잠시 뒤에 다시 보내 주세요.", "Please try again a little later.")}
          {state === "failed" && tt("보내지 못했습니다. 다시 눌러 주세요.", "That did not go through. Please try again.")}
        </p>
      </div>
    </>
  );
}
