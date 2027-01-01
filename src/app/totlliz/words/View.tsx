"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import WordsPage, { type Group } from "../WordsPage";

const GROUPS: Group[] = [
  { ko: "마음", en: "Feelings", words: [
    ["사랑해", "saranghae", "좋아하는 마음", "I love you"], ["고마워", "gomawo", "감사하는 마음", "thank you"],
    ["보고 싶어", "bogo sipeo", "그리운 마음", "I miss you"], ["행복", "haengbok", "기쁘고 넉넉함", "happiness"],
    ["힘내", "himnae", "기운을 북돋는 말", "cheer up"], ["괜찮아", "gwaenchana", "달래는 말", "it's okay"],
    ["설렘", "seollem", "두근거리는 마음", "a fluttering heart"], ["정", "jeong", "오래 쌓인 따뜻한 마음", "deep affection"]] },
  { ko: "인사", en: "Greetings", words: [
    ["안녕", "annyeong", "만날 때와 헤어질 때", "hi, bye"], ["반가워", "bangawo", "만나서 기쁠 때", "nice to meet you"],
    ["잘 자", "jal ja", "밤 인사", "good night"], ["축하해", "chukhahae", "기쁜 일이 있을 때", "congratulations"],
    ["미안해", "mianhae", "사과하는 말", "I'm sorry"], ["건배", "geonbae", "잔을 들 때", "cheers"]] },
  { ko: "고운 우리말", en: "Beautiful words", words: [
    ["하늘", "haneul", "머리 위 넓은 곳", "sky"], ["별", "byeol", "밤하늘의 빛", "star"], ["바다", "bada", "넓은 물", "sea"],
    ["윤슬", "yunseul", "햇빛에 반짝이는 잔물결", "sunlight glittering on water"], ["미리내", "mirinae", "은하수", "the Milky Way"],
    ["나비", "nabi", "꽃을 찾는 벌레", "butterfly"], ["봄", "bom", "꽃 피는 철", "spring"], ["꿈", "kkum", "바라는 일", "dream"]] },
];

export default function View() {
  const { tt } = useLang();
  return (
    <WordsPage id="words" groups={GROUPS} title={tt("인기 한국 단어 쓰기", "Popular Korean words")}
      lead={tt("한국 드라마와 노래에서 자주 듣는 말과 고운 우리말을 영문 글자로 써 보세요.", "Words you hear in Korean dramas and songs, and some of the loveliest. Write them in Hangul, with English letters.")}>
      <p style={{ margin: "14px 0 0" }}><Link href="/totlliz/oed" className="btn btn-ghost">{tt("옥스퍼드 사전에 오른 한국말 보기", "See Korean words in the Oxford dictionary")}</Link></p>
    </WordsPage>
  );
}
