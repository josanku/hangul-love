"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import Gallery from "../Gallery";
import Rights from "../Rights";
import SubNav from "../SubNav";

export default function GalleryView() {
  const ko = useLang().lang === "ko";
  return (
    <>
    <SubNav here="gallery" />
    <div className="container" style={{ paddingTop: 14, paddingBottom: 40 }}>
      <h1 className="serif" style={{ fontSize: "2rem", fontWeight: 800, margin: "0 0 14px" }}>{ko ? "모두의 글자" : "Everyone's letters"}</h1>
      <Link href="/totlliz" className="btn btn-primary" style={{ marginBottom: 24 }}>{ko ? "나도 만들기" : "Make your own"}</Link>
      <Gallery />
    </div>
    <Rights />
    </>
  );
}
