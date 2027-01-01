"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useLang } from "@/lib/i18n";
import FullFrame from "./FullFrame";
import Rights from "./Rights";
import { SCRIPTS } from "./scripts/list";
import SubNav from "./SubNav";
import { hit } from "./themes";

/** One writing board from the "In other scripts" page. */
export default function Experiment({ id }: { id: string }) {
  const { tt } = useLang();
  const s = SCRIPTS.find((x) => x.id === id)!;
  useEffect(() => { hit("page_scripts"); }, []);
  return (
    <>
      <SubNav here="scripts" />
      <h1 className="unseen">{tt(...s.name)}</h1>
      <div className="container" style={{ paddingBottom: 14 }}><Link href="/totlliz/scripts">{tt("다른 문자 모두 보기", "All scripts")}</Link></div>
      <FullFrame src={s.src} title={tt(...s.name)} minHeight={2000} />
      {s.trial && id !== "hanja" && id !== "reverse" && (
        <p className="container" style={{ margin: 0, paddingTop: 24, wordBreak: "keep-all" }}>
          {tt("실험판입니다. 이 글자를 쓰는 분이 보시기에 어색한 곳이 있으면 알려 주세요.", "This is a trial version. If you read this script and something looks wrong, please tell us.")}{" "}
          <Link href="/propose" style={{ textDecoration: "underline" }}>{tt("알려 주기", "Tell us")}</Link>
        </p>
      )}
      {/* The hanja stroke data has its own license (Arphic), written at the end of that page. */}
      {id !== "hanja" && <Rights />}
    </>
  );
}
