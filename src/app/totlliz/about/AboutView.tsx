"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { IntroFilm } from "../Films";
import { EXPERIMENTS } from "../experiments";
import FullFrame from "../FullFrame";
import Rights from "../Rights";
import SubNav from "../SubNav";

/** `ko` and `en` are rendered on the server. With only one of them, that one is shown whatever the visitor's language. */
export default function AboutView({ ko, en }: { ko?: ReactNode; en: ReactNode }) {
  const { lang, tt } = useLang();
  return (
    <>
      <SubNav here="about" />
      <div className="container" style={{ maxWidth: 1000, paddingTop: 8, paddingBottom: 24 }}><IntroFilm /></div>
      <FullFrame src="/totlliz/intro.html" title={tt("토틀리즈 한글 소개", "About TOTL LIZ")} minHeight={2400} />
      {ko && lang === "ko" ? ko : en}
      <Rights />
      <p className="container" style={{ maxWidth: 1000, paddingTop: 20, paddingBottom: 40 }}>
        {tt("실험작", "Experiment")}
        {Object.entries(EXPERIMENTS).map(([id, e]) => <span key={id} style={{ display: "block", marginTop: 6 }}><Link href={`/totlliz/${id}`} style={{ textDecoration: "underline" }}>{tt(...e.name)}</Link></span>)}
      </p>
    </>
  );
}
