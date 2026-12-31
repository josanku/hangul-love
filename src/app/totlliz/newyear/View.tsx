"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { STYLES, type Look } from "../themes";
import Looks from "../Looks";
import NameField from "../NameField";
import ThemePage from "../ThemePage";

const GREETINGS: Look[] = [
  { text: "새해 복 많이 \n받으세요\n2027" },
  { text: "건강하고\n행복한 새해", ...STYLES[1] },
  { text: "새해에도\n사랑해요", ...STYLES[2] },
  { text: "꽃길만\n걸으세요", ...STYLES[4] },
  { text: "올해도\n잘 부탁해", ...STYLES[3] },
  { text: "소원\n이루세요", ...STYLES[0], font: "Rye" },
];

export default function View() {
  const ko = useLang().lang === "ko";
  const [to, setTo] = useState("");
  const [at, setAt] = useState<number | null>(0);
  const who = to.trim();
  const looks = GREETINGS.map((l) => (who ? { ...l, text: `${who}\n${l.text}` } : l));
  return (
    <ThemePage id="newyear" title={ko ? "영문으로 한글 새해 인사 쓰기" : "New Year greetings in Hangul"}
      lead={ko ? "마음에 드는 인사를 고르세요. 아래 글자판에서 말과 모양을 바꿔 보낼 수 있습니다." : "Pick a greeting, change it below, and send it."}>
      <div style={{ marginBottom: 14 }}>
        <NameField label={ko ? "받는 사람(선택)" : "To (optional)"} value={to} placeholder={ko ? "엄마" : "Emma"} onChange={setTo} />
      </div>
      <Looks looks={looks} chosen={at} onChoose={setAt} />
    </ThemePage>
  );
}
