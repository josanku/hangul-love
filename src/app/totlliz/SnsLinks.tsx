"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";

const hit = () => navigator.sendBeacon?.("/api/totlliz/event", JSON.stringify({ e: "share_sns", src: sessionStorage.getItem("hl.src") }));

/** Buttons that open each network's own posting screen with the words and the link filled in. */
export default function SnsLinks({ url, words, lead, tail }: { url: string | null; words: string; lead?: string; tail?: string }) {
  const { tt } = useLang();
  const t = tt;
  const [copied, setCopied] = useState(false);
  const [sheet, setSheet] = useState(false); // phones: the share sheet reaches KakaoTalk and other apps
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setSheet(matchMedia("(pointer: coarse)").matches && !!navigator.share), []);

  const line = words.replace(/\s+/g, " ").trim().slice(0, 60);
  const text = `${lead || line}\n${tail ?? `${t("영문으로 쓴 한글, 토틀리즈 한글", "Hangul written with English letters, TOTL LIZ")}\n#토틀리즈한글 #TOTLLIZ #한글 #hangul`}`;
  const u = encodeURIComponent(url ?? ""), x = encodeURIComponent(text);
  const nets: [string, string][] = [
    ["X", `https://x.com/intent/post?text=${x}&url=${u}`],
    [t("페이스북", "Facebook"), `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    [t("스레드", "Threads"), `https://www.threads.com/intent/post?text=${x}&url=${u}`],
    [t("라인", "LINE"), `https://social-plugins.line.me/lineit/share?url=${u}`],
    [t("네이버 블로그·카페", "Naver"), `https://share.naver.com/web/shareView?url=${u}&title=${encodeURIComponent(tail ? line : `${line} · 토틀리즈 한글`)}`],
    ["WhatsApp", `https://wa.me/?text=${encodeURIComponent(`${text}\n${url ?? ""}`)}`],
  ];

  const copy = async () => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const style = { padding: "0.5em 1.1em", opacity: url ? 1 : 0.5 } as const;
  return (
    <div role="group" aria-label={t("SNS에 올리기", "Share to social")} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {sheet && (
        <button type="button" className="btn btn-primary" style={style} disabled={!url} onClick={() => { hit(); navigator.share({ text, url: url ?? undefined }).catch(() => {}); }}>{t("카카오톡 등 앱으로 보내기", "Send with an app")}</button>
      )}
      {nets.map(([name, href]) =>
        url ? (
          <a key={name} href={href} target="_blank" rel="noopener" className="btn btn-ghost" style={style} onClick={hit}>{name}</a>
        ) : (
          <span key={name} className="btn btn-ghost" style={style} aria-disabled="true">{name}</span>
        ),
      )}
      <button type="button" className="btn btn-ghost" style={style} disabled={!url} onClick={copy}>{copied ? t("링크 복사됨", "Link copied") : t("링크 복사", "Copy link")}</button>
      <p style={{ flexBasis: "100%", margin: 0, fontSize: "0.88rem", color: "var(--ink-soft)" }}>{t("링크를 복사해 친구에게 보내 보세요.", "Copy the link and send it to a friend.")}</p>
    </div>
  );
}
