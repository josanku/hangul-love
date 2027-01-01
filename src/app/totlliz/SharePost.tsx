"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import SnsLinks from "./SnsLinks";

/** Share button of one posted work. */
export default function SharePost({ path, text }: { path: string; text: string }) {
  const { tt } = useLang();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (open && !box.current?.open) box.current?.showModal(); }, [open]);
  return (
    <>
      <button type="button" className="btn btn-ghost" aria-haspopup="dialog" style={{ padding: "0.45em 1em" }} onClick={() => setOpen(true)}>{tt("공유하기", "Share")}</button>
      {open && (
        <dialog ref={box} onClose={() => setOpen(false)} aria-label={tt("공유하기", "Share")}
          style={{ margin: "auto", width: "min(560px, calc(100vw - 24px))", maxHeight: "92dvh", overflow: "auto", border: "1px solid var(--line)", borderRadius: 16, padding: 20, background: "var(--paper)", color: "var(--ink)" }}>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0 0 12px" }}>{text.replace(/\s+/g, " ").trim()}</h2>
          <SnsLinks url={`https://hangul.love${path}`} words={text} />
          <button type="button" className="btn btn-ghost" style={{ marginTop: 16 }} onClick={() => box.current?.close()}>{tt("닫기", "Close")}</button>
        </dialog>
      )}
    </>
  );
}
