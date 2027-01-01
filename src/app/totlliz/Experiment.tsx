"use client";

import { useLang } from "@/lib/i18n";
import { EXPERIMENTS } from "./experiments";
import FullFrame from "./FullFrame";
import Rights from "./Rights";
import SubNav from "./SubNav";

/** A side experiment. It is linked only from the end of the introduction, never from a menu. */
export default function Experiment({ id }: { id: keyof typeof EXPERIMENTS }) {
  const { tt } = useLang();
  const e = EXPERIMENTS[id];
  return (
    <>
      <SubNav here="about" />
      <FullFrame src={e.src} title={tt(...e.name)} minHeight={2000} />
      {/* The hanja stroke data has its own license (Arphic), written at the end of that page. */}
      {id !== "hanja" && <Rights />}
    </>
  );
}
