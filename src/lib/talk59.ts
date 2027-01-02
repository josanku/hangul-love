/** What people tell 59 Seconds. Shared by its API and the operator's page. The same lists are in public/59/*.html (IDEAS, TG). */
export const IDEAS: Record<string, string> = {
  duel: "친구와 나란히 겨루기", paper: "인쇄해 쓰는 따라 쓰기 종이", voices: "여러 사람의 목소리로 듣기", kids: "어린이 화면", langs: "영어 말고 다른 말로도 안내", signs: "사람들이 찍은 간판으로 놀이 만들기",
};
export const TAGS59: Record<string, string> = { fun: "재미있어요", easy: "쉬워요", hard: "어려워요", wrong: "틀린 곳이 있어요", sound: "소리가 이상해요" };
export type Talk59 = { id: string; /** The screen it was sent from */ at: string; tags: string[]; text: string; lang: string; ts: string };
