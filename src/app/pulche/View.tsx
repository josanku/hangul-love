"use client";

import { useLang } from "@/lib/i18n";
import FullFrame from "../totlliz/FullFrame";

/** The author's own handwriting, letters written out in a line. The font file itself is not offered for download. */
export default function View() {
  const { ko, tt } = useLang();
  return <FullFrame key={String(ko)} src={`/pulche/index.html${ko ? "" : "?en"}`} title={tt("조산구 풀체 한글 써보기", "JoSanKu Pulche: write Hangul in one line")} minHeight={900} />;
}
