"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { STYLES } from "../themes";
import Looks from "../Looks";
import NameField from "../NameField";
import ThemePage from "../ThemePage";

const CHEERS = ["최고야", "사랑해", "응원해", "생일 축하해", "보고 싶어", "영원히 함께"];

export default function View() {
  const ko = useLang().lang === "ko";
  const [name, setName] = useState("");
  const [at, setAt] = useState<number | null>(0);
  const star = name.trim() || "우리 별";
  const looks = CHEERS.map((c, i) => ({ text: `${star}\n${c}`, pick: [0, star.length] as [number, number], ...STYLES[[3, 2, 4, 0, 1, 5][i]] }));
  return (
    <ThemePage id="idol" title={ko ? "나의 아이돌 이름 쓰기" : "Write my idol's name in Hangul"}
      lead={ko ? "좋아하는 이름을 넣으면 응원하는 말과 함께 써 줍니다. 영문 이름은 한글로 바꿔 줍니다." : "Type the name you love and get a cheer in Hangul. Names in other alphabets can be converted."}>
      <div style={{ marginBottom: 14 }}>
        <NameField label={ko ? "아이돌 이름" : "Idol's name"} value={name} placeholder="우리 별" onChange={setName} />
      </div>
      <Looks looks={looks} chosen={at} onChoose={setAt} />
    </ThemePage>
  );
}
