"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { download, isApple } from "./photo";

type Photo = { file: File; src: string; sheet: boolean; apple: boolean };

/**
 * Puts a picture into the photo album of a phone. Browsers on iPhone save downloads to Files or Drive only,
 * so there the system sheet with "Save Image" is opened. Pressing and holding the picture works everywhere.
 * Opened by the message { totlliz: "photo", file, name } from this page or from the tool in its frame.
 */
export default function PhotoDialog() {
  const { tt } = useLang();
  const box = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [said, setSaid] = useState("");

  useEffect(() => {
    const open = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.data?.totlliz !== "photo") return;
      const file = new File([e.data.file], e.data.name, { type: e.data.file.type }), apple = isApple();
      const r = new FileReader(); // a data address, because in-app browsers cannot save a blob address
      r.onload = () => { setSaid(""); setPhoto({ file, src: String(r.result), apple, sheet: !!navigator.canShare?.({ files: [file] }) }); };
      r.readAsDataURL(file);
    };
    window.addEventListener("message", open);
    return () => window.removeEventListener("message", open);
  }, []);
  useEffect(() => { if (photo && !box.current?.open) box.current?.showModal(); }, [photo]);

  if (!photo) return null;
  const viaSheet = photo.apple && photo.sheet;
  const save = async () => {
    if (!viaSheet) {
      download(photo.file);
      return setSaid(tt("저장했습니다. 갤러리에서 보이지 않으면 그림을 길게 눌러 저장해 주세요.", "Saved. If it is not in your gallery, press and hold the picture to save it."));
    }
    try { await navigator.share({ files: [photo.file] }); } catch (e) {
      if ((e as Error).name !== "AbortError") setSaid(tt("그림을 길게 눌러 저장해 주세요.", "Press and hold the picture to save it."));
    }
  };
  return (
    <dialog ref={box} onClose={() => setPhoto(null)} aria-labelledby="photo-title"
      style={{ margin: "auto", width: "min(460px, calc(100vw - 24px))", maxHeight: "94dvh", overflow: "auto", border: "1px solid var(--line)", borderRadius: 16, padding: 18, background: "var(--paper)", color: "var(--ink)" }}>
      <h2 id="photo-title" style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0 0 10px" }}>{tt("사진에 저장", "Save to photos")}</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.src} alt={tt("저장할 그림", "Picture to save")} style={{ display: "block", maxWidth: "100%", maxHeight: "52dvh", margin: "0 auto 12px", borderRadius: 10, border: "1px solid var(--line)", background: "#fff", WebkitTouchCallout: "default" }} />
      <p style={{ margin: "0 0 12px", wordBreak: "keep-all" }}>
        {viaSheet
          ? tt("아래 단추를 누르고 ‘이미지 저장’을 고르면 사진 앱에 들어갑니다. 그림을 길게 눌러도 저장할 수 있습니다.", "Tap the button, then choose “Save Image” to put it in your photos. Pressing and holding the picture also works.")
          : tt("아래 단추를 누르거나 그림을 길게 눌러 저장하세요. 갤러리에서 볼 수 있습니다.", "Tap the button, or press and hold the picture, to save it. You will find it in your gallery.")}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button type="button" className="btn btn-primary" onClick={save}>{tt("사진에 저장", "Save to photos")}</button>
        <button type="button" className="btn btn-ghost" onClick={() => box.current?.close()}>{tt("닫기", "Close")}</button>
      </div>
      <p role="status" style={{ minHeight: "1.5em", margin: "8px 0 0" }}>{said}</p>
    </dialog>
  );
}
