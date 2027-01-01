"use client";

import { useLang } from "@/lib/i18n";
import WordsPage, { type Group } from "../WordsPage";

/**
 * Words of Korean origin that the Oxford English Dictionary added in September 2021, December 2024 and December 2025,
 * with kimchi (1976). Entries that are English phrases (K-, Korean wave, Korean barbecue) are left out.
 * Sources: Korea Herald 2021-10-08, Language Log 2025-01-12, The Star / Korea Herald 2026-01-07.
 */
const GROUPS: Group[] = [
  { ko: "새로 오른 말", en: "Newest", words: [
    ["라면", "ramyeon", "한국식 즉석 국수", "Korean instant noodles"], ["해녀", "haenyeo", "제주 바다에서 물질하는 여자", "Jeju women who free-dive"],
    ["빙수", "bingsu", "간 얼음에 팥과 과일", "shaved-ice dessert"], ["찜질방", "jjimjilbang", "땀 내고 쉬는 곳", "sauna and bathhouse"],
    ["선배", "sunbae", "먼저 시작한 사람", "a senior at school or work"], ["아줌마", "ajumma", "중년 여자", "middle-aged woman"],
    ["오피스텔", "officetel", "일터이자 집", "office and home in one"]] },
  { ko: "한류", en: "K-culture", words: [
    ["대박", "daebak", "아주 좋은 일", "jackpot, awesome"], ["파이팅", "fighting", "힘내라는 말", "you can do it"],
    ["한류", "hallyu", "세계로 퍼진 한국 문화", "the Korean wave"], ["먹방", "mukbang", "먹는 방송", "eating show"],
    ["만화", "manhwa", "한국 만화", "Korean comics"], ["노래방", "noraebang", "노래 부르는 방", "singing room"],
    ["트로트", "trot", "꺾어 부르는 대중가요", "sentimental Korean pop"], ["피시방", "PC bang", "컴퓨터 놀이방", "internet gaming room"],
    ["콩글리시", "Konglish", "한국식 영어", "Korean-style English"], ["케이 드라마", "K-drama", "한국 드라마", "Korean TV series"]] },
  { ko: "사람", en: "People", words: [
    ["오빠", "oppa", "여자가 부르는 손위 남자", "a woman's older brother"], ["언니", "unni", "여자가 부르는 손위 여자", "a woman's older sister"],
    ["누나", "noona", "남자가 부르는 손위 여자", "a man's older sister"], ["형", "hyung", "남자가 부르는 손위 남자", "a man's older brother"],
    ["막내", "maknae", "가장 어린 사람", "the youngest"], ["애교", "aegyo", "귀여운 몸짓과 말", "cute charm"], ["스킨십", "skinship", "살을 맞대는 친근함", "affectionate touch"]] },
  { ko: "먹거리", en: "Food", words: [
    ["김치", "kimchi", "소금에 절여 익힌 채소", "fermented vegetables"], ["김밥", "kimbap", "밥을 김에 만 것", "rice rolled in seaweed"],
    ["떡볶이", "tteokbokki", "매콤한 떡", "spicy rice cakes"], ["불고기", "bulgogi", "양념한 고기", "marinated grilled beef"],
    ["갈비", "galbi", "양념한 갈빗살", "grilled ribs"], ["삼겹살", "samgyeopsal", "구워 먹는 뱃살", "grilled pork belly"],
    ["치맥", "chimaek", "치킨과 맥주", "fried chicken and beer"], ["잡채", "japchae", "당면과 채소", "glass noodles"],
    ["찌개", "jjigae", "끓인 국물 요리", "stew"], ["반찬", "banchan", "밥에 곁들이는 음식", "side dishes"],
    ["동치미", "dongchimi", "국물 있는 무김치", "radish water kimchi"], ["달고나", "dalgona", "설탕 과자", "honeycomb candy"]] },
  { ko: "전통", en: "Tradition", words: [
    ["한복", "hanbok", "한국 옷", "traditional Korean clothes"], ["판소리", "pansori", "북 장단에 맞춘 소리", "sung storytelling"], ["당수도", "tang soo do", "손발로 겨루는 무술", "a martial art"]] },
];

export default function View() {
  const { tt } = useLang();
  return (
    <WordsPage id="oed" groups={GROUPS} title={tt("옥스퍼드 사전에 오른 한국말", "Korean words in the Oxford English Dictionary")}
      lead={tt("영어가 된 한국말 {n}가지입니다. 단어를 고르면 영문 글자로 쓴 한글이 됩니다.", "{n} Korean words that became English. Pick one and write it in Hangul, with English letters.", { n: GROUPS.reduce((a, x) => a + x.words.length, 0) })}>
      <p style={{ margin: "12px 0 0", fontSize: "0.9rem", color: "var(--ink-soft)" }}>
        {tt("옥스퍼드 영어사전(OED)이 2021년 9월, 2024년 12월, 2025년 12월에 새로 올린 말입니다. 김치는 1976년에 올랐습니다. 이 화면은 옥스퍼드대 출판부와 관계가 없습니다.", "Added to the Oxford English Dictionary in September 2021, December 2024 and December 2025. Kimchi entered in 1976. This page is not affiliated with Oxford University Press.")}
      </p>
    </WordsPage>
  );
}
