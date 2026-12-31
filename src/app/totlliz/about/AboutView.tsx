"use client";

import { useLang } from "@/lib/i18n";
import FullFrame from "../FullFrame";
import Rights from "../Rights";
import SubNav from "../SubNav";

export default function AboutView() {
  const { lang } = useLang();
  return (
    <>
      <SubNav here="about" />
      <FullFrame src="/totlliz/intro.html" title={lang === "ko" ? "토틀리즈 한글 소개" : "About TOTL LIZ"} minHeight={2400} />
      <Rights />
    </>
  );
}
