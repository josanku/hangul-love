import "server-only";
import { createHash } from "node:crypto";
import { K, listPush, listRange, listRemove } from "@/lib/kv";

/** 59한글 rankings. "sec": every letter opened (ms). "min": Newborn to King Sejong's Star Pupil (ms of play). */
export const BOARDS = ["sec", "min"] as const;
export type Board = (typeof BOARDS)[number];
/** k is a hash of the key the browser keeps, so a person holds one place and can take it away. */
export type Place = { k: string; name: string; ms: number; lang: string; day: string };

// Faster than this cannot be done by hand: the page itself waits between taps.
export const LIMIT: Record<Board, [number, number]> = { sec: [6_000, 3_600_000], min: [90_000, 36_000_000] };
const KEEP = 590;
const BAD = ["시발", "씨발", "씨팔", "시팔", "병신", "지랄", "개새", "새끼", "좆", "보지", "자지", "섹스", "창녀", "걸레", "니미", "느금", "엠창", "일베", "한남", "김치녀", "쪽바리", "짱깨", "깜둥"];

export const isBoard = (v: unknown): v is Board => BOARDS.includes(v as Board);
export const keyHash = (key: string) => createHash("sha256").update(key).digest("hex").slice(0, 16);
/** Hangul only, one to seven blocks: a nickname, never a sentence or a link. */
export function nameOf(v: unknown) {
  const s = String(v ?? "");
  return /^[가-힣]{1,7}$/.test(s) && !BAD.some((b) => s.includes(b)) ? s : "";
}

export async function places(board: Board): Promise<Place[]> {
  const all = (await listRange(K.rank59(board), 0, KEEP + 50)).map((s) => (typeof s === "string" ? JSON.parse(s) : s) as Place);
  return all.sort((a, b) => a.ms - b.ms || a.day.localeCompare(b.day));
}

/** Keeps the better of the two times. Returns the place, or 0 when it is outside the list. */
export async function enter(board: Board, p: Place): Promise<number> {
  const all = await places(board), old = all.find((x) => x.k === p.k);
  const now = old && old.ms <= p.ms ? { ...old, name: p.name } : p;
  if (!old && all.length >= KEEP) {
    const last = all[all.length - 1];
    if (last.ms <= now.ms) return 0;
    await listRemove(K.rank59(board), JSON.stringify(last));
  }
  if (old) await listRemove(K.rank59(board), JSON.stringify(old));
  await listPush(K.rank59(board), JSON.stringify(now), KEEP + 50);
  return (await places(board)).findIndex((x) => x.k === p.k) + 1;
}

export async function leave(board: Board, k: string): Promise<boolean> {
  const p = (await places(board)).find((x) => x.k === k);
  if (p) await listRemove(K.rank59(board), JSON.stringify(p));
  return !!p;
}
