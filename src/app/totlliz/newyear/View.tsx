"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { type Look } from "../themes";
import Looks from "../Looks";
import NameField from "../NameField";
import ThemePage from "../ThemePage";

const UPRIGHT = { lay: 0, same: false, oh: 0 } as const;
// One font each, so the visitor can compare fonts as well as words. Font names are those of the tool.
const GREETINGS: Look[] = [
  { text: "새해 복 많이 \n받으세요\n2027" },
  { text: "당신이\n있어서\n따뜻했어요", font: "Futura", ...UPRIGHT, col: 4, oh: 2 },
  { text: "올해도\n나는\n네 편이야", font: "Bodoni", ...UPRIGHT, col: 0 },
  { text: "웃는 날이\n더 많기를", font: "Lobster", col: 2, oh: 1 },
  { text: "별처럼\n빛나는\n한 해", font: "Limelight", col: 4, oh: 6 },
  { text: "꽃길만\n걸으세요", font: "Abril", col: 2, oh: 5 },
  { text: "새해에도\n사랑해요", font: "Playfair", col: 5, oh: 2 },
  { text: "천천히\n가도\n괜찮아", font: "Poiret", ...UPRIGHT, col: 3, ink: "#1B3F94" },
  { text: "지난 한 해\n고마웠어요", font: "Typewriter", ...UPRIGHT, col: 3 },
  { text: "네가\n나의\n새해야", font: "Rye", col: 5, oh: 3 },
  { text: "다\n잘될 거야", font: "Oswald", ...UPRIGHT, col: 0, oh: 6 },
  { text: "좋은 일만\n가득하기를", font: "Cinzel", ...UPRIGHT, col: 4 },
  { text: "보고 싶은\n얼굴\n꼭 만나요", font: "Almendra", col: 2 },
  { text: "너의 봄이\n되어 줄게", font: "Chancery", col: 4, oh: 3 },
  { text: "새날\n새 꿈\n새 마음", font: "Inline", ...UPRIGHT, col: 0 },
  { text: "늘\n건강하세요", font: "Slab", ...UPRIGHT, col: 2, oh: 1 },
  { text: "함께라서\n고마워요", font: "Courier", col: 5, oh: 2 },
  { text: "소원\n이루세요", font: "Shade", col: 2 },
  { text: "올해도\n잘 부탁해", font: "Helvetica", ...UPRIGHT, col: 5, oh: 1 },
  { text: "엄마 아빠\n사랑해요", font: "Times", ...UPRIGHT, col: 0, oh: 2 },
  { text: "다시\n시작하는\n우리", font: "Megrim", ...UPRIGHT, col: 3 },
  { text: "오늘도\n내일도\n행복", font: "Pixel", ...UPRIGHT, col: 5, oh: 6 },
  { text: "그대\n마음에\n해가 뜨길", font: "Blackletter", ...UPRIGHT, col: 3, ink: "#B0142B", oh: 6 },
  { text: "새해에는\n더 자주\n봐요", font: "Glitch", col: 4, oh: 5 },
  { text: "너라는\n별을\n만난 해", font: "Codystar", ...UPRIGHT, col: 3, ink: "#1B3F94", oh: 6 },
  { text: "달콤한\n새해\n보내요", font: "Candy", col: 2, oh: 2 },
  { text: "몽글몽글\n설레는\n새해", font: "Bubbles", col: 5, oh: 1 },
  { text: "힘차게\n달려요", font: "Faster", ...UPRIGHT, col: 0 },
  { text: "내 마음\n활짝\n피어나", font: "Cherry", col: 4, oh: 5 },
  { text: "추억은\n오래오래", font: "Rampart", ...UPRIGHT, col: 2, oh: 3 },
];

export default function View() {
  const ko = useLang().lang === "ko";
  const [to, setTo] = useState("");
  const [at, setAt] = useState<number | null>(0);
  const who = to.trim();
  const looks = GREETINGS.map((l) => (who ? { ...l, text: `${who}\n${l.text}` } : l));
  return (
    <ThemePage id="newyear" title={ko ? "영문으로 한글 새해 인사 쓰기" : "New Year greetings in Hangul"}
      lead={ko ? "마음에 드는 말과 글꼴을 고르세요. 영문 글꼴 30가지로 썼습니다. 아래 글자판에서 말과 모양을 바꿔 보낼 수 있습니다." : "30 greetings in 30 English fonts. Pick one, change it below, and send it."}>
      <div style={{ marginBottom: 14 }}>
        <NameField label={ko ? "받는 사람(선택)" : "To (optional)"} value={to} placeholder={ko ? "엄마" : "Emma"} onChange={setTo} />
      </div>
      <Looks small looks={looks} notes={GREETINGS.map((l) => l.font ?? "Monoton")} chosen={at} onChoose={setAt} />
    </ThemePage>
  );
}
