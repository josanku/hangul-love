import type { Sample, tool } from "../themes";

type Kit = ReturnType<NonNullable<ReturnType<typeof tool>>["kit"]>;
const SHOW = ["Times", "Monoton", "Bodoni", "Lobster", "Limelight", "Cherry", "Abril", "Futura", "Rye", "Bubbles", "Cinzel", "Oswald"]; // fonts that look unlike one another
const one = <T,>(a: T[], i: number) => a[i % a.length];
const dark = (c: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); return r * 0.3 + g * 0.59 + b * 0.11 < 140; };

export const KINDS = [
  { id: "all", ko: "여러 가지", en: "All kinds" },
  { id: "font", ko: "글꼴마다", en: "By font" },
  { id: "color", ko: "색마다", en: "By color" },
  { id: "ground", ko: "바탕색마다", en: "By background" },
  { id: "layout", ko: "배치마다", en: "By layout" },
  { id: "picture", ko: "그림 넣기", en: "With pictures" },
  { id: "hangul", ko: "한글 글꼴", en: "Hangul fonts" },
  { id: "word", ko: "낱말마다 다른 글꼴", en: "A new font for every word" },
  { id: "mixed", ko: "글꼴 섞기", en: "Mixed fonts" },
] as const;
export type Kind = (typeof KINDS)[number]["id"];

/** Every word in its own font (mf 3). No font comes twice until all have been used. */
const byWord = (k: Kit): Sample[] => Array.from({ length: 36 }, (_, i) => ({ f: "Times", mf: 3, mx: k.latin, fs: i + 1, lay: i % 3 === 1 ? 1 : 0, amt: 60, seed: i + 1, tone: i + 1, col: one([0, 12, 5, 3, 6, 20, 7, 17], i), oh: i % 4 === 3 ? 2 : 0, ...(i % 8 === 3 ? { ink: "#ffffff", bg: one(k.bgs.slice(9), i) } : {}) }));

/** Every sample of one kind, in order. "all" goes on with new mixtures each time. */
export function listOf(kind: Kind, k: Kit): Sample[] {
  const latin = k.fonts.slice(0, k.latin), hangul = k.fonts.slice(k.latin);
  const cols = Array.from({ length: k.cols + 1 }, (_, i) => i).filter((c) => c !== 2 && c !== 3); // 2 has no button, 3 is one ink
  switch (kind) {
    case "all": return [...byWord(k).slice(0, 2), ...k.looks, ...Array.from({ length: 202 }, k.made)];
    case "word": return byWord(k);
    case "font": return [
      ...latin.map((f) => ({ f })),
      ...latin.map((f, i) => ({ f, lay: 1, amt: 70, seed: i + 1, tone: i + 1, col: one(cols, i * 5 + 3), oh: i % 8, fl: i % 6 })),
    ];
    case "color": return [0, 1, 2].flatMap((r) => cols.map((col, i) => ({ f: one(SHOW, i + r * 5), col, lay: r === 1 ? 1 : 0, amt: 70, tone: r + 1, oh: r === 2 ? 1 + (i % 7) : 0 })));
    case "ground": return [0, 1, 2, 3].flatMap((r) => k.bgs.map((bg, i) => ({
      f: one(SHOW, i + r * 7), bg, lay: r % 2, amt: 70, seed: i + 1, tone: i + 1, ...(r < 2 ? { col: 3, ink: dark(bg) ? "#ffffff" : "#000000" } : { col: one([12, 5, 8, 6], i + r) }), oh: r > 1 ? one([2, 0, 6, 3], i) : 0,
    })));
    case "layout": return SHOW.flatMap((f, i) => [0, 1, 3, 4, 2].map((lay) => ({ f, lay, mid: 45, amt: 80, seed: i + 1, tone: i + 1, same: i % 3 !== 2, col: one([3, 0, 5, 12, 7, 6], i) })));
    case "picture": return [0, 1, 2].flatMap((r) => [
      ...[1, 2, 3, 4, 5, 6, 7].map((oh) => ({ oh })), ...[1, 2, 3, 4, 5, 6, 7, 8].map((tri) => ({ tri })), ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((sq) => ({ sq })), { oh: 7, tri: 7, sq: 7 },
    ].map((p, i) => ({ f: one(SHOW, i + r * 5), lay: r === 1 ? 1 : 0, amt: 60, fl: i % 6, seed: i + 1, tone: i + 1, col: r === 0 ? 3 : one([12, 5, 9, 19, 16], i + r), ...p })));
    case "hangul": return [{}, { lay: 1, amt: 60, col: 12 }, { col: 3, ink: "#ffffff", bg: "#e5202b" }, { col: 17 }, { col: 3, bg: "#ffd84d" }, { lay: 1, amt: 60, col: 19 }, { col: 3, ink: "#ffffff", bg: "#0067b8" }, { col: 25 }].flatMap((o) => hangul.map((f, i) => ({ f, seed: i + 1, tone: i + 1, ...o })));
    case "mixed": return Array.from({ length: 48 }, (_, i) => ({ f: "Times", mf: 1 + (i % 2), mx: k.latin, fs: i + 1, lay: i % 4 > 1 ? 1 : 0, amt: 60, seed: i + 1, tone: i + 1, col: one([3, 5, 12, 0, 6, 20, 17, 7], i), oh: i % 6 === 5 ? 7 : 0, ...(i % 8 === 0 ? { ink: "#ffffff", bg: one(k.bgs.slice(9), i / 8) } : {}) }));
  }
}
