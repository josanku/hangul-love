"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import SnsLinks from "./SnsLinks";

/** What the tool hands over: packed state, preview picture, typed words, and the full-size PNG. */
export type Work = { s: string; img: string; text: string; name: string; file: Blob };

export default function ShareDialog({ work, gift, onClose }: { work: Work; gift?: string; onClose: () => void }) {
  const { lang, tt } = useLang();
  const t = tt;
  const box = useRef<HTMLDialogElement>(null);
  const [url, setUrl] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const [file] = useState(() => new File([work.file], work.name, { type: "image/png" }));
  const [sheet] = useState(() => matchMedia("(pointer: coarse)").matches && !!navigator.canShare?.({ files: [file] }));

  useEffect(() => {
    const d = box.current;
    if (d && !d.open) d.showModal();
  }, []);

  // The link is made first, so that the buttons open at the moment they are pressed.
  useEffect(() => {
    let live = true;
    const q = [gift && "g=1", lang !== "ko" && `l=${lang}`].filter(Boolean).join("&"); // the preview speaks the sender's language
    fetch("/api/short", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ s: work.s, img: work.img }),
      signal: AbortSignal.timeout(6000),
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((d) => live && setUrl(d?.id ? `https://hangul.love/t/${d.id}${q && `?${q}`}` : `https://hangul.love/totlliz#s=${work.s}`));
    return () => { live = false; };
  }, [work, gift, lang]);

  const picture = async () => {
    navigator.sendBeacon?.("/api/totlliz/event", JSON.stringify({ e: "share_sns", src: sessionStorage.getItem("hl.src") }));
    if (sheet) {
      try {
        await navigator.share({ files: [file] });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
    setSaid(gift ? t("그림을 저장했습니다. 친구에게 보내 주세요.", "Picture saved. Send it to your friend.") : t("그림을 저장했습니다. 인스타그램에서 새 게시물로 올려 주세요.", "Picture saved. Post it from Instagram."));
  };

  return (
    <dialog ref={box} onClose={onClose} aria-labelledby="sns-title"
      style={{ margin: "auto", width: "min(560px, calc(100vw - 24px))", maxHeight: "92dvh", overflow: "auto", border: "1px solid var(--line)", borderRadius: 16, padding: 20, background: "var(--paper)", color: "var(--ink)" }}>
      <h2 id="sns-title" style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0 0 12px" }}>{gift ? t("친구에게 선물 보내기", "Send the gift") : t("SNS에 올리기", "Share to social")}</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={work.img} alt={t("올릴 그림", "Picture to share")} width={1200} height={630} style={{ width: "100%", height: "auto", borderRadius: 10, border: "1px solid var(--line)", background: "#fff" }} />
      <p style={{ margin: "14px 0 8px", fontWeight: 700 }}>{gift ? t("링크로 보내기", "Send a link") : t("그림과 함께 링크로 올리기", "Post a link with the picture")}</p>
      <SnsLinks url={url} words={work.text} lead={gift && t("{name}, 한글 이름을 선물합니다.", "{name}, here is your name in Hangul.", { name: gift })} />
      <p style={{ margin: "18px 0 8px", fontWeight: 700 }}>{gift ? t("그림으로 보내기", "Send the picture") : t("그림 파일로 올리기", "Post the picture itself")}</p>
      <button type="button" className="btn btn-primary" onClick={picture}>
        {sheet ? t("인스타그램·카카오톡 등으로 보내기", "Send to Instagram and other apps") : gift ? t("그림 저장", "Save picture") : t("인스타그램용 그림 저장", "Save picture for Instagram")}
      </button>
      <p role="status" style={{ minHeight: "1.5em", margin: "8px 0" }}>{said}</p>
      <button type="button" className="btn btn-ghost" onClick={() => box.current?.close()}>{t("닫기", "Close")}</button>
    </dialog>
  );
}
