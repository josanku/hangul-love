"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Comments from "@/components/Comments";
import LikeButton from "@/components/LikeButton";
import { useLang } from "@/lib/i18n";
import { meaningOf } from "../../meaning";
import SnsLinks from "../../SnsLinks";
import { isExample, postPath } from "../../paths";

type Props = { id: string; s: string; text: string; name: string; note: string; ts: string };

export default function PostPage({ id, s, text, name, note, ts }: Props) {
  const { ko, lang, tt } = useLang();
  const t = tt;
  const router = useRouter();
  const [key, setKey] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const [reported, setReported] = useState(false);
  const src = `/totlliz/p/${id}/image.jpg`;

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setKey(localStorage.getItem(`hl.post.${id}`));
    } catch {}
  }, [id]);

  const sharePicture = async () => {
    setSaid("");
    try {
      const file = new File([await (await fetch(src)).blob()], `토틀리즈한글-${id}.jpg`, { type: "image/jpeg" });
      if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
        return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(file);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
      setSaid(t("그림을 저장했습니다.", "Picture saved."));
    } catch (e) {
      if ((e as Error).name !== "AbortError") setSaid(t("그림을 보내지 못했습니다.", "Could not share the picture."));
    }
  };

  const remove = async () => {
    if (!key || !confirm(t("올린 글자와 의견을 지울까요? 되돌릴 수 없습니다.", "Delete this and its comments? This cannot be undone."))) return;
    const r = await fetch(`/api/totlliz/posts?id=${id}`, { method: "DELETE", headers: { "x-post-key": key } }).catch(() => null);
    if (!r?.ok) return setSaid(t("지우지 못했습니다.", "Could not delete."));
    try { localStorage.removeItem(`hl.post.${id}`); } catch {}
    router.push("/totlliz/gallery");
  };

  const report = async () => {
    const r = await fetch(`/api/totlliz/report?id=${id}`, { method: "POST" }).catch(() => null);
    if (r?.ok) setReported(true);
  };

  const quiet = { background: "none", border: "none", padding: "10px 0", color: "var(--ink-soft)", textDecoration: "underline", cursor: "pointer", font: "inherit", fontSize: "0.9rem" } as const;

  return (
    <div className="container-narrow" style={{ paddingTop: 20, paddingBottom: 40 }}>
      <Link href="/totlliz/gallery" style={{ color: "var(--ink-soft)" }}>{t("모두의 글자", "Everyone's letters")}</Link>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={text} width={1200} height={630} style={{ width: "100%", height: "auto", display: "block", margin: "12px 0 16px", border: "1px solid var(--line)", borderRadius: 14, background: "#fff" }} />
      <h1 style={{ fontSize: "1.4rem", fontWeight: 800, margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{note || text.trim()}</h1>
      {!ko && meaningOf(text) && <p style={{ margin: "2px 0 0" }}>{tt("", meaningOf(text))}</p>}
      <p style={{ color: "var(--ink-soft)", margin: "4px 0 18px" }}>
        {isExample(id) && <>{t("보기", "Example")} · </>}{name} · <time dateTime={ts} suppressHydrationWarning>{new Date(ts).toLocaleDateString(lang, { timeZone: "Asia/Seoul" })}</time>
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
        <a href={`/totlliz#s=${s}`} className="btn btn-primary" onClick={() => navigator.sendBeacon?.("/api/totlliz/event", JSON.stringify({ e: "remix", src: sessionStorage.getItem("hl.src") }))}>{t("이어서 만들기", "Remix this")}</a>
        <button className="btn btn-ghost" onClick={sharePicture}>{t("그림 공유", "Share picture")}</button>
      </div>
      <div style={{ display: "grid", gap: 14, justifyItems: "start" }}>
        <LikeButton path={postPath(id)} />
        <SnsLinks url={`https://hangul.love${postPath(id)}`} words={text} />
      </div>
      <p role="status" style={{ minHeight: "1.5em", margin: "8px 0 0" }}>{said}</p>
      <Comments heading={t("의견", "Comments")} placeholder={t("이 글자에 의견을 남겨 주세요…", "What do you think?")} />
      <div style={{ display: "flex", gap: 20, marginTop: 28 }}>
        {key && <button style={quiet} onClick={remove}>{t("내가 올린 글자 지우기", "Delete my post")}</button>}
        <button style={quiet} onClick={report} disabled={reported}>{reported ? t("신고했습니다", "Reported") : t("신고", "Report")}</button>
      </div>
    </div>
  );
}
