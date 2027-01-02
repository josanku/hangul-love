"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { isEn, langOf } from "./enPath";

/** Site languages, each under its own name. Korean and English are written in the code; the rest live in src/locales, keyed by the English text. */
export const LANGS = [
  ["ko", "한국어"], ["en", "English"], ["ja", "日本語"], ["zh", "中文"], ["es", "Español"], ["fr", "Français"], ["de", "Deutsch"],
  ["pt", "Português"], ["ru", "Русский"], ["ar", "العربية"], ["hi", "हिन्दी"], ["id", "Bahasa Indonesia"], ["vi", "Tiếng Việt"], ["th", "ไทย"],
] as const;
export type Lang = (typeof LANGS)[number][0];

type Dict = Record<string, { ko: string; en: string }>;

/** UI copy. Add keys as needed; every value is bilingual. */
export const t: Dict = {
  "site.title": { ko: "한글 러브", en: "Hangul Love" },
  "site.tagline": {
    ko: "한글을 읽고, 배우고, 즐기고, 나누다",
    en: "Read, learn, enjoy & share Hangul",
  },
  "nav.home": { ko: "홈", en: "Home" },
  "nav.book": { ko: "책", en: "The Book" },
  "nav.jeongeum": { ko: "한글정음 2.0", en: "Jeongeum 2.0" },
  "nav.59": { ko: "59초 한글", en: "Hangul in 59 seconds" },
  "nav.ime": { ko: "한글 입력기", en: "Hangul Keyboard" },
  "nav.learn": { ko: "배우기", en: "Learn" },
  "nav.art": { ko: "한글아트", en: "Hangul Art" },
  "nav.totlliz": { ko: "토틀리즈 한글", en: "TOTL LIZ" },
  "nav.pulche": { ko: "조산구 풀체", en: "JoSanKu Pulche" },
  "nav.name": { ko: "내 한글이름", en: "My Hangul Name" },
  "nav.search": { ko: "검색", en: "Search" },
  "nav.wehome": { ko: "위홈과 한글", en: "Wehome" },
  "nav.propose": { ko: "협력 제안", en: "Work with us" },
  "nav.about": { ko: "소개", en: "About" },

  "home.heroTitle": { ko: "한글, 사랑하다", en: "Hangul, with Love" },
  "home.heroSub": {
    ko: "세종이 남긴 소리의 과학. 두 권의 책을 무료로 읽고, 59초 만에 원리를 깨우치고, 예술로 즐기세요.",
    en: "The science of sound King Sejong left us. Read both books free, grasp the logic in 59 seconds, and enjoy it as art.",
  },
  "home.readBook": { ko: "책 읽기", en: "Read the book" },
  "home.learn59": { ko: "59초 만에 깨우치기", en: "Learn in 59 seconds" },

  "home.cardBookT": { ko: "두 권의 책", en: "Two Books" },
  "home.cardBookD": {
    ko: "『한글정음』(한국어)과 『HANGUL, The Cosmic Philosophy』(영어) 전문을 챕터별로.",
    en: "Full text of Hangul Jeongeum (Korean) and HANGUL, The Cosmic Philosophy (English), chapter by chapter.",
  },
  "home.cardLearnT": { ko: "ᄋᆞ시므 AhSiMeu · 59초", en: "AhSiMeu · 59s" },
  "home.cardLearnD": {
    ko: "하늘(ㆍ)·사람(ㅣ)·땅(ㅡ) 세 점으로 한글의 원리를 순식간에.",
    en: "Sky (ㆍ), Person (ㅣ), Earth (ㅡ) — three strokes that unlock all of Hangul.",
  },
  "home.cardArtT": { ko: "한글아트", en: "Hangul Art" },
  "home.cardArtD": {
    ko: "자모가 살아 움직이는 생성 예술. hangulart.com 에서 더 보기.",
    en: "Generative art where letters come alive. More at hangulart.com.",
  },
  "home.cardNameT": { ko: "내 한글이름", en: "My Hangul Name" },
  "home.cardNameD": {
    ko: "당신의 이름을 한글로. myhangulname.com 에서 카드로 만들어 보세요.",
    en: "Your name in Hangul. Make a card at myhangulname.com.",
  },

  "book.title": { ko: "두 권의 책", en: "The Books" },
  "book.intro": {
    ko: "챕터를 눌러 웹에서 바로 읽으세요. 언어는 각 페이지에서 전환됩니다.",
    en: "Tap a chapter to read on the web. Switch language on each page.",
  },
  "book.readKo": { ko: "한국어", en: "Korean" },
  "book.readEn": { ko: "English", en: "English" },
  "book.downloadPdf": { ko: "PDF 내려받기", en: "Download PDF" },
  "book.prev": { ko: "이전", en: "Prev" },
  "book.next": { ko: "다음", en: "Next" },
  "book.toc": { ko: "목차", en: "Contents" },

  "learn.title": { ko: "한글 배우기", en: "Learn Hangul" },
  "learn.ashimeuTitle": {
    ko: "ᄋᆞ시므(AhSiMeu) — 한글 59초 만에 깨우치기",
    en: "AhSiMeu — Learn Hangul in 59 Seconds",
  },
  "learn.ashimeuLead": {
    ko: "한글은 외우는 글자가 아니라 이해하는 글자입니다. 단 세 점에서 모든 것이 나옵니다.",
    en: "Hangul is not memorized but understood. Everything grows from just three points.",
  },
  "learn.try": { ko: "자모 조합기", en: "Jamo builder" },

  "about.title": { ko: "소개", en: "About" },

  "common.enjoy": { ko: "이어서 즐기기", en: "Keep exploring" },
  "common.openSite": { ko: "사이트 열기 ↗", en: "Open site ↗" },
  "common.backHome": { ko: "← 홈으로", en: "← Home" },
};

// Filled before a language is shown, so that looking a text up stays synchronous.
const words: Partial<Record<Lang, Record<string, string>>> = {};
const isLang = (x: unknown): x is Lang => LANGS.some(([l]) => l === x);

async function learn(lang: Lang) {
  if (lang === "ko" || lang === "en" || words[lang]) return;
  words[lang] = (await import(`../locales/${lang}.json`)).default;
}

type Vars = Record<string, string | number>;
export function pickText(lang: Lang, ko: string, en: string, vars?: Vars): string {
  const s = lang === "ko" ? ko : words[lang]?.[en] ?? en;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => String(vars[k] ?? m)) : s;
}

export function tr(key: string, lang: Lang): string {
  const e = t[key];
  return e ? pickText(lang, e.ko, e.en) : key;
}

/** The visitor's choice, or a language named in the address (?lang=ja, /en), or the browser's. Search engines get each page in its own language. */
function firstLang(): Lang {
  const asked = new URLSearchParams(location.search).get("lang");
  if (isLang(asked)) {
    try { localStorage.setItem("hl.lang", asked); } catch {}
    return asked;
  }
  if (/bot|crawl|spider|slurp|yeti|inspectiontool/i.test(navigator.userAgent)) return langOf(location.pathname);
  try {
    const saved = localStorage.getItem("hl.lang");
    if (isLang(saved)) return saved;
  } catch {}
  if (isEn(location.pathname)) return "en";
  for (const l of navigator.languages ?? [navigator.language]) {
    const code = l.slice(0, 2).toLowerCase();
    if (isLang(code)) return code;
  }
  return "en";
}

type Ctx = {
  lang: Lang;
  ko: boolean;
  setLang: (l: Lang) => void;
  /** Korean and English text in, the visitor's language out. {name} marks are filled from vars. */
  tt: (ko: string, en: string, vars?: Vars) => string;
};
const LangContext = createContext<Ctx>({ lang: "ko", ko: true, setLang: () => {}, tt: (ko) => ko });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, show] = useState<Lang>(langOf(usePathname() ?? "/"));

  const turn = useCallback(async (l: Lang) => {
    await learn(l).catch(() => {});
    show(l);
    document.documentElement.lang = l; // the writing tool inside the page follows this
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { turn(firstLang()); }, [turn]);

  const setLang = useCallback((l: Lang) => {
    try { localStorage.setItem("hl.lang", l); } catch {}
    turn(l);
  }, [turn]);

  const value = useMemo<Ctx>(() => ({ lang, ko: lang === "ko", setLang, tt: (ko, en, vars) => pickText(lang, ko, en, vars) }), [lang, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
