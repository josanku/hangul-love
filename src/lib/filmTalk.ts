import type { T2 } from "./films";

/** What people say about a film. Shared by the box under each film, its API and the operator's page. */
export const TAGS = ["right", "easy", "hard", "fast", "slow", "small", "sound"] as const;
export type Tag = (typeof TAGS)[number];
export const TAG: Record<Tag, { say: T2; /** What the operator could change when many say so */ fix?: string }> = {
  right: { say: ["딱 좋아요", "Just right"] },
  easy: { say: ["쉬워요", "Too easy"], fix: "쉽다는 사람이 많습니다. 낱말을 조금 더 어렵게 하거나 다음 편으로 이어 주세요." },
  hard: { say: ["어려워요", "Too hard"], fix: "어렵다는 사람이 많습니다. 쉬운 낱말을 먼저 넣거나 읽는 법을 함께 보여 주세요." },
  fast: { say: ["너무 빨라요", "Too fast"], fix: "빠르다는 사람이 많습니다. 글자를 더 오래 보여 주세요." },
  slow: { say: ["너무 느려요", "Too slow"], fix: "느리다는 사람이 많습니다. 글자가 나오는 사이를 줄여 주세요." },
  small: { say: ["글자가 작아요", "Letters too small"], fix: "글자가 작다는 사람이 많습니다. 글자를 키워 주세요." },
  sound: { say: ["소리가 아쉬워요", "Sound could be better"], fix: "소리가 아쉽다는 사람이 많습니다. 목소리와 크기를 확인해 주세요." },
};
export const NOTE_MAX = 200;

/** /59/fast-ko-tall.mp4 → /59/fast-ko: the wide and the tall cut count as one film, each language apart. */
export const filmId = (src: string) => src.replace(/\.mp4$/, "").replace(/[-_](wide|tall|h|v)$/, "");

export type FilmNote = { id: string; film: string; tags: Tag[]; text: string; lang: string; ts: string };
export type FilmReport = { film: string; likes: number; sent: number; tags: Partial<Record<Tag, number>>; notes: FilmNote[] };
