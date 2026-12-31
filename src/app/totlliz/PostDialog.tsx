"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";

export type Draft = { s: string; img: string };

const field = { padding: "0.65em 0.8em", borderRadius: 10, border: "1px solid var(--line)", background: "var(--paper)", color: "var(--ink)", font: "inherit", fontSize: 16, width: "100%" } as const;

/** Asks for a name and a line before the letters are posted for everyone. */
export default function PostDialog({ draft, onClose }: { draft: Draft; onClose: () => void }) {
  const { lang } = useLang();
  const t = (ko: string, en: string) => (lang === "ko" ? ko : en);
  const router = useRouter();
  const box = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState(() => {
    try { return localStorage.getItem("hl.name") ?? ""; } catch { return ""; }
  });
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const d = box.current;
    if (d && !d.open) d.showModal();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/totlliz/posts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...draft, name, note }),
      });
      const d = await r.json();
      if (d.ok) {
        try {
          localStorage.setItem("hl.name", name);
          localStorage.setItem(`hl.post.${d.id}`, d.key); // lets this browser delete it later
        } catch {}
        router.push(`/totlliz/p/${d.id}`);
        return;
      }
      setError(d.error === "many"
        ? t("한 시간에 올릴 수 있는 수를 넘었습니다. 잠시 뒤 다시 올려 주세요.", "Too many posts this hour. Please try later.")
        : t("올리지 못했습니다. 다시 눌러 주세요.", "Could not post. Please try again."));
    } catch {
      setError(t("올리지 못했습니다. 연결을 확인해 주세요.", "Could not post. Check your connection."));
    }
    setBusy(false);
  };

  return (
    <dialog ref={box} onClose={onClose} aria-labelledby="post-title"
      style={{ margin: "auto", width: "min(520px, calc(100vw - 24px))", maxHeight: "92dvh", overflow: "auto", border: "1px solid var(--line)", borderRadius: 16, padding: 20, background: "var(--paper)", color: "var(--ink)" }}>
      <h2 id="post-title" style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0 0 12px" }}>{t("모두에게 올리기", "Post for everyone")}</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={draft.img} alt={t("올릴 그림", "Picture to post")} width={1200} height={630} style={{ width: "100%", height: "auto", borderRadius: 10, border: "1px solid var(--line)", background: "#fff" }} />
      <form onSubmit={submit} style={{ display: "grid", gap: 12, marginTop: 14 }}>
        <label>{t("이름 (선택)", "Name (optional)")}<input style={field} value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></label>
        <label>{t("한마디 (선택)", "A line (optional)")}<input style={field} value={note} maxLength={200} onChange={(e) => setNote(e.target.value)} /></label>
        <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.9rem" }}>{t("올리면 누구나 볼 수 있고 의견을 남길 수 있습니다. 올린 기기에서 지울 수 있습니다.", "Anyone can see it and comment. You can delete it from this device.")}</p>
        {error && <p role="alert" style={{ margin: 0, color: "var(--red)" }}>{error}</p>}
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-primary" disabled={busy}>{busy ? t("올리는 중", "Posting") : t("올리기", "Post")}</button>
          <button type="button" className="btn btn-ghost" onClick={() => box.current?.close()}>{t("닫기", "Close")}</button>
        </div>
      </form>
    </dialog>
  );
}
