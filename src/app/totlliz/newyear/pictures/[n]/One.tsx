"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { NEW_YEAR } from "../../../greetings";
import Rights from "../../../Rights";
import SnsLinks from "../../../SnsLinks";
import SubNav from "../../../SubNav";
import { savePictureLink } from "../../../photo";
import { hit } from "../../../themes";
import { useMeans } from "../../../useMeans";

/** One New Year picture with its own address, so that a shared link shows this very picture. */
export default function One({ n }: { n: number }) {
  const { tt } = useLang();
  const means = useMeans();
  const l = NEW_YEAR[n - 1], id = String(n).padStart(2, "0"), src = `/totlliz/cards/newyear-${id}.jpg`, words = l.text.replace(/\s+/g, " ").trim();
  const go = (i: number) => `/totlliz/newyear/pictures/${((i - 1 + NEW_YEAR.length) % NEW_YEAR.length) + 1}`;
  return (
    <>
      <SubNav />
      <div className="container" style={{ maxWidth: 640, paddingTop: 8, paddingBottom: 24 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={words} width={1080} height={1080} style={{ display: "block", width: "100%", height: "auto", borderRadius: 16, border: "1px solid var(--line)", background: "#fff" }} />
        <h1 style={{ fontSize: "1.4rem", fontWeight: 800, margin: "14px 0 0", wordBreak: "keep-all" }}>{words}</h1>
        <p style={{ margin: "2px 0 0" }}>{means(l.en)}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, margin: "14px 0 18px" }}>
          <a href={src} download={`totlliz-newyear-${id}.jpg`} className="btn btn-primary" onClick={(e) => { hit("save_picture"); savePictureLink(e); }}>{tt("내려받기", "Download")}</a>
          <Link href={`/totlliz/newyear?n=${n}`} className="btn btn-ghost">{tt("나도 작성해 보기", "Write my own")}</Link>
        </div>
        <SnsLinks url={`https://hangul.love${go(n)}`} words={l.text} />
        <nav style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 26 }}>
          <Link href={go(n - 1)}>{tt("이전 그림", "Previous")}</Link>
          <Link href="/totlliz/newyear/pictures">{tt("모두 보기", "See all")}</Link>
          <Link href={go(n + 1)}>{tt("다음 그림", "Next")}</Link>
        </nav>
      </div>
      <Rights />
    </>
  );
}
