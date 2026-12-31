"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { STYLES } from "../themes";
import Looks from "../Looks";
import ThemePage from "../ThemePage";
import { pill } from "../ui";

/** The first three groups are words the Oxford English Dictionary added in its 2021 and December 2024 updates. */
const GROUPS: { ko: string; en: string; words: [string, string, string, string][] }[] = [
  { ko: "한류", en: "K-culture", words: [
    ["대박", "daebak", "아주 좋은 일", "jackpot, awesome"], ["파이팅", "fighting", "힘내라는 말", "you can do it"],
    ["한류", "hallyu", "세계로 퍼진 한국 문화", "the Korean wave"], ["한복", "hanbok", "한국 옷", "traditional Korean clothes"],
    ["먹방", "mukbang", "먹는 방송", "eating show"], ["만화", "manhwa", "한국 만화", "Korean comics"],
    ["노래방", "noraebang", "노래 부르는 방", "singing room"], ["판소리", "pansori", "북 장단에 맞춘 소리", "sung storytelling"]] },
  { ko: "사람", en: "People", words: [
    ["오빠", "oppa", "여자가 부르는 손위 남자", "a woman's older brother"], ["언니", "unni", "여자가 부르는 손위 여자", "a woman's older sister"],
    ["누나", "noona", "남자가 부르는 손위 여자", "a man's older sister"], ["형", "hyung", "남자가 부르는 손위 남자", "a man's older brother"],
    ["막내", "maknae", "가장 어린 사람", "the youngest"], ["애교", "aegyo", "귀여운 몸짓과 말", "cute charm"]] },
  { ko: "먹거리", en: "Food", words: [
    ["김밥", "kimbap", "밥을 김에 만 것", "rice rolled in seaweed"], ["떡볶이", "tteokbokki", "매콤한 떡", "spicy rice cakes"],
    ["불고기", "bulgogi", "양념한 고기", "marinated grilled beef"], ["치맥", "chimaek", "치킨과 맥주", "fried chicken and beer"],
    ["삼겹살", "samgyeopsal", "구워 먹는 뱃살", "grilled pork belly"], ["잡채", "japchae", "당면과 채소", "glass noodles"],
    ["달고나", "dalgona", "설탕 과자", "honeycomb candy"], ["찌개", "jjigae", "끓인 국물 요리", "stew"]] },
  { ko: "마음", en: "Feelings", words: [
    ["안녕", "annyeong", "만날 때와 헤어질 때", "hi, bye"], ["사랑해", "saranghae", "좋아하는 마음", "I love you"],
    ["고마워", "gomawo", "감사하는 마음", "thank you"], ["행복", "haengbok", "기쁘고 넉넉함", "happiness"],
    ["보고 싶어", "bogo sipeo", "그리운 마음", "I miss you"], ["힘내", "himnae", "기운을 북돋는 말", "cheer up"]] },
];

export default function View() {
  const ko = useLang().lang === "ko";
  const [g, setG] = useState(0);
  const [at, setAt] = useState<number | null>(0);
  const { words } = GROUPS[g];
  return (
    <ThemePage id="words" title={ko ? "인기 한국 단어 쓰기" : "Popular Korean words"}
      lead={ko ? "대박, 오빠, 먹방, 떡볶이는 옥스퍼드 영어사전에도 올랐습니다. 영어가 된 한국말을 영문 글자로 써 보세요." : "Daebak, oppa, mukbang and tteokbokki are in the Oxford English Dictionary. Write them in Hangul, with English letters."}>
      <div role="group" aria-label={ko ? "단어 갈래" : "Word groups"} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        {GROUPS.map((x, i) => (
          <button key={x.en} type="button" aria-pressed={i === g} className="btn btn-ghost" style={{ ...pill, borderColor: i === g ? "var(--ink)" : undefined }} onClick={() => { setG(i); setAt(null); }}>{ko ? x.ko : x.en}</button>
        ))}
      </div>
      <Looks min={200} looks={words.map(([w], i) => ({ text: w, ...STYLES[(i + g) % STYLES.length] }))} notes={words.map(([, r, k, e]) => `${r} · ${ko ? k : e}`)} chosen={at} onChoose={setAt} />
      <p style={{ margin: "12px 0 0", fontSize: "0.9rem", color: "var(--ink-soft)" }}>
        {g < 3
          ? ko ? "이 갈래의 말은 모두 2021년과 2024년에 옥스퍼드 영어사전에 새로 오른 말입니다." : "Every word in this group was added to the Oxford English Dictionary in 2021 or 2024."
          : ko ? "한국 드라마와 노래에서 자주 듣는 말입니다." : "Words you often hear in Korean dramas and songs."}
      </p>
    </ThemePage>
  );
}
