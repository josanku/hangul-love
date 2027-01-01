import { BIRTHDAY, NEW_YEAR } from "./greetings";
import { LINES } from "./idol/lines";
import { LINES as OLD_LINES, WORDS as OLD_WORDS } from "../ime/examples";
import { OED } from "./oed/words";
import { WORDS } from "./words/words";

const bare = (s: string) => s.replace(/[\s\p{P}]/gu, "");
let table: [words: string, en: string][] | null = null;
const all = () => (table ??= [
  ...[...NEW_YEAR, ...BIRTHDAY].map((l): [string, string] => [bare(l.text), l.en]),
  ...LINES.flatMap((g) => g.list.map(([t, en]): [string, string] => [bare(t.replace(/\{아?\}/g, "")), en])),
  ...[...WORDS, ...OED].flatMap((g) => g.words.map(([w, , , en]): [string, string] => [bare(w), en])),
  ...[...OLD_WORDS, ...OLD_LINES].map((l): [string, string] => [bare(l.text), l.mean]),
  [bare("새해 복 많이 받으세요"), "Happy New Year"], [bare("생일 축하해요"), "Happy birthday"], [bare("사랑해요"), "I love you"],
  [bare("고마워요"), "Thank you"], [bare("감사합니다"), "Thank you"], [bare("안녕하세요"), "Hello"],
].sort((a, b) => b[0].length - a[0].length) as [string, string][]);

/** True only for the very words we offer. A greeting with a name added is not one of them. */
export function offered(text: string): boolean {
  const s = bare(text);
  return !!s && all().some(([w]) => w === s);
}

/**
 * English meaning of words we know: the greetings and words offered on these pages. A name of up to
 * twelve letters may stand before or after. Anything else gives "": there is no translator behind this.
 */
export function meaningOf(text: string): string {
  const s = bare(text);
  if (!s) return "";
  const exact = all().find(([w]) => w === s);
  if (exact) return exact[1];
  return all().find(([w]) => w.length >= 4 && s.length - w.length <= 12 && (s.startsWith(w) || s.endsWith(w)))?.[1] ?? "";
}
