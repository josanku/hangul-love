"use client";

import { useState, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { STYLES, type Look, type Theme } from "./themes";
import Looks from "./Looks";
import Pills from "./Pills";
import ThemePage from "./ThemePage";
import { useMeans } from "./useMeans";

export type Group = { ko: string; en: string; words: [hangul: string, latin: string, ko: string, en: string, /** What the picture looks like, for words chosen by shape; `ko` then says the same. */ look?: string][] };
const UP = { lay: 0, same: false, oh: 0 } as const;
const MORE: Omit<Look, "text">[] = [
  ...STYLES, { font: "Cherry", col: 5, oh: 5 }, { font: "Futura", ...UP, col: 4, oh: 6 }, { font: "Rampart", ...UP, col: 8, oh: 3 },
  { font: "Bubbles", col: 5, oh: 1 }, { font: "Candy", col: 12, oh: 2 }, { font: "Playfair", ...UP, col: 0, oh: 1 },
];

/** 찰랑찰랑 is one word; in a picture its two halves stand one above the other. */
const twoLines = (w: string) => w.replace(/^(\S{2,})\1$/, "$1\n$1");

/** Words to choose from, in groups. Each picture shows how the word is read and what it means. */
export default function WordsPage({ id, groups, title, lead, children }: { id: Theme; groups: Group[]; title: string; lead: string; children?: ReactNode }) {
  const { ko, tt } = useLang();
  const means = useMeans();
  const [g, setG] = useState(0);
  const [at, setAt] = useState<number | null>(0);
  const [open, setOpen] = useState(false);
  const { words } = groups[g];
  return (
    <ThemePage id={id} title={title} lead={lead}>
      <Pills label={tt("단어 갈래", "Word groups")} items={groups.map((x) => tt(x.ko, x.en))} at={g} onPick={(i) => { setG(i); setAt(null); setOpen(true); }} />
      <Looks small open={open} onOpen={setOpen} looks={words.map(([w, , , , look], i) => ({ text: twoLines(w), ...MORE[(i + g * 5) % MORE.length], ...(look && UP) }))} names={words.map(([w]) => w)} means={words.map(([, , , e]) => means(e))} notes={words.map(([, r, k, , look]) => (look ? `${r} · ${tt(`${k}처럼 보입니다`, "It looks like: {look}", { look: means(look) })}` : ko ? `${r} · ${k}` : r))} chosen={at} onChoose={setAt} />
      {children}
    </ThemePage>
  );
}
