"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import Gallery from "../Gallery";
import Rights from "../Rights";
import Popular from "../Popular";
import SubNav from "../SubNav";

export default function GalleryView() {
  const { tt } = useLang();
  return (
    <>
    <SubNav here="gallery" />
    <div className="container" style={{ paddingTop: 14, paddingBottom: 40 }}>
      <h1 className="serif" style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 14px" }}>{tt("모두의 글자", "Everyone's letters")}</h1>
      <p style={{ margin: "-6px 0 14px", wordBreak: "keep-all" }}>{tt("글자를 만든 뒤 그림 아래에서 '모두에게 올리기'를 누르면 여기에 나옵니다. 마음에 드는 글자에 좋아요를 누르고, 이어서 내 말로 바꿔 보세요.", "Make your letters, post them with the button under the picture, and they appear here. Like the ones you enjoy, or remix them with your own words.")}</p>
      <Link href="/totlliz" className="btn btn-primary" style={{ marginBottom: 24 }}>{tt("나도 만들기", "Make your own")}</Link>
      <Gallery />
      <Popular />
    </div>
    <Rights />
    </>
  );
}
