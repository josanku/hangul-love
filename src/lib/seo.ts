// Title, description and machine-readable facts for every page, in Korean and in English, all in one place.
// The Korean page is at <path>, the English one at /en<path>. A new page needs a line in PAGES, a page.tsx that calls meta() and <PageData>,
// and a line in src/app/en/[[...path]]/page.tsx. The sitemap and the language links follow from PAGES.
import type { Metadata } from "next";
import { BOOK_FILMS } from "./bookFilms";
import { BOOK_TITLE, BOOK_TOTAL, coverSrc } from "./bookPages";
import { CHAPTERS } from "./chapters";
import { EN } from "./enPath";
import { FILMS } from "./films";
import { SCRIPTS } from "@/app/totlliz/scripts/list";
import { PARTS } from "./jeongeum";
import { WORDS as ONSUL } from "@/app/onsul/words";

export const SITE = "https://hangul.love";
export type L = "ko" | "en";
type Two = [ko: string, en: string];
type Img = [url: string, w: number, h: number];
type Node = Record<string, unknown>;
type Page = { title: Two; about: Two; img: Img; data?: (l: L) => Node[]; video?: string; keywords?: string[] };

const og = (url: string): Img => [url, 1200, 630];
const PLAIN = og("/opengraph-image");
const ME = { "@id": `${SITE}/#josanku` }, US = { "@id": `${SITE}/#wehome` };
const abs = (p: string) => (p.startsWith("http") ? p : SITE + p);
const i = (l: L) => (l === "ko" ? 0 : 1);
/** The address of a page in one language. */
export const at = (path: string, l: L) => (l === "ko" ? path : path === "/" ? EN : EN + path);

const book = (l: L): Node => ({
  "@type": "Book", "@id": `${SITE}/book#${l}`, name: BOOK_TITLE[l], inLanguage: l, numberOfPages: BOOK_TOTAL[l], author: ME, isAccessibleForFree: true,
  url: `${SITE}/read/${l}/1`, image: abs(coverSrc(l)), about: l === "ko" ? "훈민정음 해례본" : "Hunminjeongeum Haerye, the 1446 book that explains Hangul",
});
const film = (l: L, name: string, description: string, file: string, poster: string, sec: number, page: string): Node => ({
  "@type": "VideoObject", name, description, contentUrl: abs(file), thumbnailUrl: [abs(poster)], uploadDate: "2027-01-01T21:00:00+09:00",
  duration: `PT${Math.floor(sec / 60)}M${Math.round(sec % 60)}S`, inLanguage: l, isAccessibleForFree: true, url: abs(page), creator: ME, publisher: US,
});
const app = (name: string, alternateName: string[], description: string, url: string, applicationCategory: string): Node => ({
  "@type": "WebApplication", name, alternateName, description, url: abs(url), applicationCategory, operatingSystem: "Web", isAccessibleForFree: true,
  offers: { "@type": "Offer", price: 0, priceCurrency: "KRW" }, creator: ME, publisher: US,
});
const lesson = (l: L, name: string, description: string, url: string, timeRequired?: string): Node => ({
  "@type": "LearningResource", name, description, url: abs(at(url, l)), inLanguage: l, learningResourceType: "lesson", educationalLevel: "beginner",
  teaches: l === "ko" ? "한글 낱자의 원리와 읽기" : "How Hangul letters are made and read", isAccessibleForFree: true, author: ME, ...(timeRequired && { timeRequired }),
});

// Names as on the page itself (src/app/59/films/View.tsx).
const FILMS_59: [file: string, sec: number, name: Two, about: Two][] = [
  ["birth", 59, ["한글이 자라나는 차례", "How Hangul grows"], ["하늘, 사람, 땅에서 시작해 한글이 나오는 차례를 59초에 봅니다.", "Sky, person, earth: how every letter grows from three shapes, in 59 seconds."]],
  ["fast", 59, ["59초 한글", "Hangul in 59 seconds"], ["동그라미, 세모, 네모에서 한글까지 59초에 봅니다.", "From circle, triangle and square to Hangul in 59 seconds."]],
  ["read", 159, ["59초 한글 2편, 읽기 연습", "Hangul in 59 seconds, part 2: reading practice"], ["낱말을 먼저 읽고 답을 확인합니다.", "Read each word out loud, then check the answer."]],
  ["along", 59, ["59초 한글 3편, 따라 읽기", "Hangul in 59 seconds, part 3: read along"], ["낱말 서른 개를 쉬지 않고 읽습니다.", "Read 30 words without stopping."]],
  ["street", 59, ["59초 한글 4편, 거리에서 한글 찾기", "Hangul in 59 seconds, part 4: Hangul hiding in the street"], ["거리에서 만나는 모양 속에서 한글 낱자를 찾습니다.", "Find Hangul letters in the shapes of the street."]],
  ["words59", 294, ["낱말 쉰아홉으로 한글 읽기", "Read Hangul with 59 words"], ["모든 닿소리와 홀소리가 들어간 낱말을 되풀이해 읽습니다.", "Practice every basic letter, slowly first, then 59 words in 59 seconds."]],
  ["arirang", 212, ["아리랑으로 한글 깨우치기", "Read Hangul with Arirang"], ["낱자 넷이면 아리랑을 읽습니다. 한 줄씩 부르며 읽어 보세요. 아티스트, 소속사와 관계없는 영상입니다.", "Four letters are enough to read “Arirang”. Learn line by line, then sing. Not affiliated with any artist or agency."]],
  ["song-treasure-nallina", 137, ["노래 속 한글: 〈난리나〉 속 낱말", "Hangul in K-pop: words in “NALLY-NA”"], ["트레저 노래 〈난리나〉(2026)에 나오는 낱말로 한글을 읽습니다. 아티스트, 소속사와 관계없는 한글 학습 영상입니다.", "Learn to read Hangul with words that appear in “NALLY-NA” (2026) by TREASURE. A Hangul lesson, not affiliated with the artist or the label."]],
  ["song-cortis-redred", 145, ["노래 속 한글: 〈REDRED〉 속 낱말", "Hangul in K-pop: words in “REDRED”"], ["코르티스 노래 〈REDRED〉(2026)에 나오는 낱말로 한글을 읽습니다. 아티스트, 소속사와 관계없는 한글 학습 영상입니다.", "Learn to read Hangul with words that appear in “REDRED” (2026) by CORTIS. A Hangul lesson, not affiliated with the artist or the label."]],
  ["drama-parasite", 198, ["영화 말로 한글 익히기: 기생충", "Hangul from K-movie lines: Parasite"], ["영화 『기생충』(2019)에 나온 짧은 말로 한글을 읽습니다. 영화, 제작사, 배급사와 관계없는 영상입니다.", "Read Hangul with short lines heard in the film “Parasite” (2019). Not affiliated with the film, its producers or distributors."]],
  ["drama-agentkim", 183, ["드라마 말로 한글 익히기: 김부장", "Hangul from K-drama lines: Agent Kim Reactivated"], ["SBS 드라마 『김부장』(2026)에 나온 짧은 말로 한글을 읽습니다. 드라마, 제작사, 방송사와 관계없는 영상입니다.", "Read Hangul with short lines heard in “Agent Kim Reactivated” (SBS, 2026). Not affiliated with the drama, its producers or broadcasters."]],
  ["drama-tantara", 194, ["드라마 말로 한글 익히기: 천천히 강렬하게", "Hangul from K-drama lines: Tantara"], ["넷플릭스 시리즈 『천천히 강렬하게』(2026)에 나온 짧은 말로 한글을 읽습니다. 드라마, 제작사, 넷플릭스와 관계없는 영상입니다.", "Read Hangul with short lines heard in “Tantara” (Netflix, 2026). Not affiliated with the drama, its producers or Netflix."]],
  ["shapes", 152, ["동그라미 세모 네모에서 한글까지", "From circle, triangle and square to Hangul"], ["세 도형에서 한글 낱자가 나오는 차례를 천천히 봅니다.", "How the letters of Hangul grow out of three shapes, step by step."]],
];

export const PAGES: Record<string, Page> = {
  "/": {
    title: ["Hangul Love — 한글을 읽고 배우고 즐기다", "Hangul Love: read, learn and enjoy the Korean alphabet"],
    about: ["『한글정음』과 『HANGUL, The Cosmic Philosophy』 두 권의 책을 무료로 읽고, 59초 만에 한글의 원리를 깨우치고, 토틀리즈 한글과 한글아트로 즐기는 곳. 한글 아티스트 조산구가 만듭니다.", "Read two books on Hunminjeongeum free, see how Hangul works in 59 seconds, and play with Hangul as art. A free site by Hangul artist Jo SanKu."],
    img: PLAIN, data: () => [book("ko"), book("en")],
  },
  "/book": {
    title: ["한글정음과 HANGUL, The Cosmic Philosophy", "Two free books on Hangul and Hunminjeongeum"],
    about: ["훈민정음 해례본을 오늘의 말로 풀어 쓴 조산구의 책 『한글정음』(한국어 388쪽)과 『HANGUL, The Cosmic Philosophy』(영어 428쪽)를 무료로 읽고 검색합니다.", "Read Jo SanKu's two books on Hunminjeongeum, the 1446 text that introduced Hangul: HANGUL, The Cosmic Philosophy (English, 428 pages) and 한글정음 (Korean, 388 pages)."],
    img: PLAIN, data: () => [book("ko"), book("en")],
  },
  "/book/contents": {
    title: ["한글정음 전체 차례 · HANGUL full contents", "Full contents of HANGUL, The Cosmic Philosophy"],
    about: ["『한글정음』과 『HANGUL, The Cosmic Philosophy』의 본문과 부록을 작은 제목, 표, 그림까지 모두 담은 차례. 누르면 그 쪽이 열립니다.", "Every heading, table and picture in the two books, from King Sejong's preface to the appendix. Tap one and that page opens."],
    img: PLAIN,
  },
  "/book/jeoma": {
    title: ["정음점자와 보탬: 한글 원리의 확장 · Jeongeum Braille", "Jeongeum Braille and other extensions of Hangul"],
    about: ["점의 배열이 곧 낱자의 모양인 정음점자를 소개합니다. 한글을 만든 원리가 점자, 한글아트, 배우기로 뻗어 가는 모습을 봅니다.", "Jeongeum Braille arranges its dots in the shape of each Hangul letter. See how the principle behind Hangul reaches into touch, art and learning."],
    img: [`/jeoma/slide-1.png`, 1200, 675],
  },
  "/jeongeum": {
    title: ["한글정음 2.0: 한글을 만든 원리 · Hangul Jeongeum 2.0", "Hangul Jeongeum 2.0: how the Korean alphabet was designed"],
    about: ["훈민정음 해례본을 지금 세대에게 다시 쓴 글 열네 편. 한자 풀이는 덜어 내고 한글을 만든 원리만 남겼습니다.", "The 1446 book that explained Hangul, rewritten for today in fourteen short pieces about how the letters were designed."],
    img: PLAIN, data: (l) => [lesson(l, l === "ko" ? "한글정음 2.0" : "Hangul Jeongeum 2.0", PAGES["/jeongeum"].about[i(l)], "/jeongeum")],
  },
  ...Object.fromEntries(PARTS.map((p): [string, Page] => [`/jeongeum/${p.id}`, {
    title: [`${p.t[0]} · 한글정음 2.0`, `${p.t[1]} · Hangul Jeongeum 2.0`], about: p.s, img: PLAIN,
    data: (l) => [lesson(l, p.t[i(l)], p.s[i(l)], `/jeongeum/${p.id}`)],
  }])),
  "/learn": {
    title: ["한글 59초 만에 배우기, ᄋᆞ시므(AhSiMeu) · Learn Hangul", "Learn Hangul from three marks: AhSiMeu"],
    about: ["하늘(ㆍ), 사람(ㅣ), 땅(ㅡ) 세 점으로 한글의 원리를 배웁니다. 낱자를 눌러 글자를 만들어 보는 조합기가 있습니다.", "Learn the logic of the Korean alphabet from three marks: sky (ㆍ), person (ㅣ) and earth (ㅡ). Then put letters together in the builder."],
    img: PLAIN, data: (l) => [lesson(l, l === "ko" ? "ᄋᆞ시므로 한글 배우기" : "Learn Hangul with AhSiMeu", PAGES["/learn"].about[i(l)], "/learn")],
  },
  "/59/films": {
    title: ["59초 한글 영상과 한글표 · Hangul in 59 seconds", "Hangul in 59 seconds: free films and letter charts"],
    about: ["동그라미, 세모, 네모에서 시작해 한글 낱자를 모두 익히고 글자를 읽습니다. 5×5 한글표와 한눈표. Learn to read Hangul from a circle, a triangle and a square.", "Learn to read Hangul, the Korean alphabet, from a circle, a triangle and a square. Short free films, a 5×5 letter chart and a one-look table."],
    img: ["/59/miso59.jpg", 1280, 720],
    data: (l) => [lesson(l, l === "ko" ? "59초 한글" : "Hangul in 59 seconds", PAGES["/59/films"].about[i(l)], "/59/films"),
      ...FILMS_59.map(([f, sec, n, a]) => film(l, n[i(l)], a[i(l)], `/59/${f}-${l}-wide.mp4`, `/59/${f}-${l}-wide.jpg`, sec, at("/59/films", l)))],
  },
  "/59/about": {
    title: ["59한글 소개 · About 59 Hangul", "About 59 Hangul: how Korean letters fit together"],
    about: ["한글은 배우는 것이 아니라 깨우치는 것. 한글을 전혀 모르는 사람이 59초에 원리를 깨우치고, 59분이면 한국 거리를 읽게 되는 무료 놀이입니다.", "59 Hangul is a free game for people who know no Hangul. See how every letter is made in 59 seconds, then read the streets of Korea in 59 minutes."],
    img: ["/59/shapes-en-wide.jpg", 1920, 1080],
  },
  "/ime": {
    title: ["한글 입력기 · Hangul Keyboard", "Hangul keyboard online, with old Hangul letters"],
    about: ["오늘 한글과 옛한글을 웹에서 바로 치고 복사합니다. 하늘아(ㆍ), ㅿ ㆁ ㆆ ㅸ, 방점까지 됩니다. 옛한글 글꼴 여섯 가지. Type today's Hangul and old Hangul online.", "Type modern and 15th-century Hangul in your browser and copy it. Includes ㆍ, ㅿ, ㆁ, ㆆ, ㅸ and tone dots, with six old Hangul fonts. Nothing to install."],
    img: PLAIN, keywords: ["한글 입력기", "옛한글 입력기", "옛한글 자판", "아래아", "하늘아", "방점", "old Hangul keyboard"],
    data: (l) => [app(l === "ko" ? "한글 입력기" : "Hangul Keyboard", ["하늘아 글판", "Old Hangul keyboard"], PAGES["/ime"].about[i(l)], at("/ime", l), "UtilitiesApplication")],
  },
  "/art": {
    title: ["한글아트 · Hangul Art", "Hangul Art: generative art made of Korean letters"],
    about: ["한글 낱자가 살아 움직이는 생성 예술을 봅니다. 자모 흐름, 아리랑, 옛한글 작품을 화면에서 바로 감상하세요. 한글 아티스트 조산구의 작품입니다.", "Generative art in which the letters of Hangul move: jamo flows, Arirang and old Hangul. Works by Hangul artist Jo SanKu, playing in your browser."],
    img: PLAIN,
  },
  "/name": {
    title: ["내 한글이름 · My Hangul Name", "Your name in Hangul: My Hangul Name"],
    about: ["어느 나라 이름이든 소리 나는 대로 한글로 바꿔 줍니다. 아름다운 카드로 만들어 나눌 수 있습니다. Write your name in Hangul by its sound.", "Write a name from any language in Hangul by its sound and turn it into a card you can share. Free."],
    img: PLAIN,
  },
  "/search": {
    title: ["본문 검색 · Search the books", "Search the books on Hangul"],
    about: ["『한글정음』과 『HANGUL, The Cosmic Philosophy』의 본문을 낱말로 찾습니다. 찾은 쪽을 바로 열 수 있습니다.", "Search the full text of 한글정음 and HANGUL, The Cosmic Philosophy, then open the page you need."],
    img: PLAIN,
  },
  "/about": {
    title: ["한글.love 소개 · About", "About Hangul.love"],
    about: ["한글.love는 한글을 세계와 나누는 무료 사이트입니다. 한글 아티스트이자 『한글정음』의 지은이 조산구가 이끄는 위홈의 사회적 가치 창출 프로젝트입니다.", "Hangul.love is a free site that shares Hangul with the world: a Social Value Creation project of Wehome, led by Jo SanKu, Hangul artist and author."],
    img: PLAIN,
  },
  "/wehome": {
    title: ["위홈과 한글", "Wehome and Hangul"],
    about: ["한글.love는 공유숙박 플랫폼 위홈의 사회적 가치 창출(SVC) 프로젝트입니다. 한글정음, 마이한글네임, 한글아트, 토틀리즈 한글, 광화문 디지털 현판, 온슬과 한슬을 소개합니다.", "Hangul.love is a Social Value Creation project of Wehome, a home-sharing platform in Korea. See its Hangul work: books, My Hangul Name, art, TOTL LIZ and more."],
    img: og("/wehome/og.jpg"),
  },
  "/onsul": {
    title: ["온슬과 한슬, 인공지능을 부르는 우리말", "Onsul and Hansul: Korean names for AI"],
    about: ["온슬은 온 세상의 슬기, 인공지능과 슈퍼지능을 부르는 우리말입니다. 한슬은 모두의 AI입니다. 어려운 AI 말을 고운 우리말로 다듬어 보세요.", "Onsul (온슬), the wisdom of the whole world, is a proposed Korean name for AI and superintelligence. Hansul (한슬) is AI for everyone. See AI terms in native Korean."],
    img: og("/onsul/og.jpg"),
    data: (l) => [{
      "@type": "DefinedTermSet", "@id": `${SITE}/onsul#words`, name: l === "ko" ? "AI를 부르는 우리말" : "Native Korean words for AI", inLanguage: l, creator: ME,
      hasDefinedTerm: ONSUL.map(([w, sound, now, ko, en]) => ({ "@type": "DefinedTerm", name: w, alternateName: sound, description: l === "ko" ? `${now}: ${ko}` : en })),
    }],
  },
  "/propose": {
    title: ["협력 제안", "Work with us on Hangul"],
    about: ["한글로 함께 하고 싶은 일을 남겨 주세요. 사용 허가, 전시와 상품, 교육, 취재 모두 좋습니다.", "Tell us what you would like to do with Hangul: licensing, exhibitions, products, education or press."],
    img: og("/wehome/og.jpg"),
  },
  "/totlliz": {
    title: ["토틀리즈 한글 TOTL LIZ", "TOTL LIZ: write Hangul with English letters"],
    about: ["한글을 치면 영문 대문자를 돌리고 쌓아 한글로 써 주는 토틀리즈 한글(TOTL LIZ). 글꼴과 색을 고르고 그림으로 저장하거나 공유하세요. 무료이고 로그인이 없습니다.", "Type Korean and TOTL LIZ draws it by turning and stacking English capital letters. Pick fonts and colors, then save or share the picture. Free, no sign-in."],
    img: og("/totlliz/og.jpg"),
    data: (l) => [{ ...app("TOTL LIZ", ["토틀리즈 한글", "토틀리즈", "TOTLLIZ"], PAGES["/totlliz"].about[i(l)], "/totlliz", "DesignApplication"), "@id": `${SITE}/totlliz#work`, image: `${SITE}/totlliz/og.jpg`, datePublished: "2027-01-01" }],
  },
  "/totlliz/newyear": {
    title: ["토틀리즈 한글로 새해 인사 전하세요 · 토틀리즈 한글", "Korean New Year greetings in English letters"],
    about: ["독특한 토틀리즈 한글로 새해 인사를 전해 보세요. 새해 복 많이 받으세요 같은 인사를 골라 글꼴과 색을 바꾸고 그림으로 보냅니다.", "Send a New Year greeting in Korean, such as 새해 복 많이 받으세요, drawn with turned English capitals. Choose a line, a font and colors, then share it."],
    img: og("/totlliz/og-newyear.jpg"),
  },
  "/totlliz/newyear/pictures": {
    title: ["새해 인사 그림 내려받기 · 토틀리즈 한글", "Korean New Year greeting pictures to download"],
    about: ["여러 영문 글꼴로 쓴 한글 새해 인사 그림을 한눈에 보고 내려받으세요. 메신저와 SNS에 바로 보낼 수 있습니다.", "Korean New Year greetings written in many English fonts. See them all at once and download the ones you like."],
    img: og("/totlliz/og-newyear-pictures.jpg"),
  },
  "/totlliz/birthday": {
    title: ["영문으로 한글 생일 축하 쓰기 · 토틀리즈 한글", "Happy birthday in Korean, drawn with English letters"],
    about: ["생일 축하해, 태어나 줘서 고마워. 많이 쓰는 생일 축하 말을 영문 글자로 쓴 한글로 골라 보내세요.", "Say happy birthday in Korean: 생일 축하해, and other lines Koreans use, drawn in TOTL LIZ with English capitals. Choose one and send it."],
    img: og("/totlliz/og-birthday.jpg"),
  },
  "/totlliz/oed": {
    title: ["옥스퍼드 사전에 오른 한국말 · 토틀리즈 한글", "Korean words in the Oxford English Dictionary"],
    about: ["대박, 오빠, 먹방, 해녀, 라면. 옥스퍼드 영어사전에 오른 한국말을 골라 영문 글자로 쓴 한글로 만들어 보세요.", "Daebak, oppa, mukbang, haenyeo, ramyeon: Korean words that entered the Oxford English Dictionary, with meanings, written in Hangul made of English letters."],
    img: og("/totlliz/og-oed.jpg"),
  },
  "/totlliz/name": {
    title: ["내 이름을 한글로 쓰기 · 토틀리즈 한글", "Write your name in Hangul with English letters"],
    about: ["어느 나라 이름이든 한글로 바꾸고 영문 글자로 그려 줍니다. 친구에게 한글아트로 선물해 보세요.", "Type a name from any language. It turns into Hangul by its sound, then TOTL LIZ draws it with English capitals. Keep it or send it as a gift."],
    img: og("/totlliz/og-name.jpg"),
  },
  "/totlliz/idol": {
    title: ["나의 아이돌에게 한글로 쓰기 · 토틀리즈 한글", "Write to your K-pop idol in Korean"],
    about: ["방탄소년단, 블랙핑크, 스트레이 키즈. 좋아하는 이름에 응원 팻말, 새해 인사, 생일 축하를 영문 글자로 만든 한글로 써 보내세요.", "Make a cheering sign, a New Year wish or a birthday line in Korean for BTS, BLACKPINK, Stray Kids and more, drawn with English letters. A fan tool, not affiliated."],
    img: og("/totlliz/og-idol.jpg"),
  },
  "/totlliz/words": {
    title: ["인기 한국 단어 쓰기 · 토틀리즈 한글", "Popular Korean words and what they mean"],
    about: ["사랑해, 찰랑찰랑, 두근두근, 윤슬. 드라마와 노래에서 듣는 말, 소리와 몸짓을 그린 말, 고운 우리말을 영문 글자로 만든 한글로 써 보세요.", "Saranghae, dugeun-dugeun, yunseul: Korean words from dramas and songs, sound words and beautiful native words, with meanings, to write in TOTL LIZ."],
    img: og("/totlliz/og-words.jpg"),
  },
  "/totlliz/old": {
    title: ["영문으로 옛한글 쓰기 · 토틀리즈 한글", "Old Hangul of the 15th century, in English letters"],
    about: ["ㅿ ㆁ ㆆ ㅸ ㆍ과 여러 낱자가 겹친 옛한글을 영문 글자로 씁니다. 훈민정음 해례본의 낱말과 세종 서문을 고르거나 직접 쳐 보세요.", "Write old Hangul, with letters such as ㅿ ㆁ ㆆ ㅸ ㆍ, using English capitals. Choose words from the Hunminjeongeum Haerye or King Sejong's preface."],
    img: og("/totlliz/og-old.jpg"),
  },
  "/totlliz/one": {
    title: ["한 글자, 여러 모습 · 토틀리즈 한글", "One Korean letter, 25 looks · TOTL LIZ"],
    about: ["글자 하나를 넣으면 글꼴과 색, 그림이 저마다 다른 스물다섯 가지 모습으로 나옵니다. 섞을 때마다 새로 나오고 한 장으로 저장할 수 있습니다.", "Type one Korean letter and see it in 25 different fonts, colors and styles. Shuffle for more and save them as one picture."],
    img: og("/totlliz/og-samples.jpg"),
  },
  "/totlliz/samples": {
    title: ["글꼴과 모양 보기 · 토틀리즈 한글", "TOTL LIZ fonts and styles"],
    about: ["'사랑해요 위홈'을 온갖 글꼴과 색, 바탕, 배치, 그림으로 써 본 견본 모음. 마음에 드는 것을 눌러 내 말로 바꿔 써 보세요.", "The same Korean words in every font, color, background and layout of TOTL LIZ. Tap one you like and write your own words in it."],
    img: og("/totlliz/og-samples.jpg"),
  },
  "/totlliz/scripts": {
    title: ["다른 문자로 한글 써 보기 · 토틀리즈 한글", "Hangul written in the scripts of the world"],
    about: ["일본 가나, 아랍, 히브리, 태국, 타밀, 데바나가리, 캐나다 원주민 글자와 유니코드 도형으로 한글을 써 보세요. Write Hangul with the letters of other scripts.", "Write Hangul with Japanese kana, Arabic, Hebrew, Thai, Tamil, Devanagari, Canadian Aboriginal syllabics or Unicode shapes."],
    img: og("/totlliz/og-scripts.jpg"),
  },
  "/totlliz/hanja": {
    title: ["토틀리즈 한자: 한자의 획을 영문 대문자로 쓰기", "TOTL LIZ Hanja: Chinese characters in English letters"],
    about: ["한자의 획을 영문 대문자로 쓰는 실험작입니다. An experiment: the strokes of Chinese characters, written with English capital letters.", "An experiment that draws the strokes of Chinese characters with English capital letters."],
    img: og("/totlliz/og-hanja.jpg"),
  },
  "/totlliz/reverse": {
    title: ["거꾸로 토틀리즈: 한글 낱자로 영어 쓰기", "TOTL LIZ in reverse: English written in Hangul letters"],
    about: ["한글 닿소리와 홀소리를 돌리고, 뒤집고, 쌓아서 영문 대문자를 씁니다. English written in Hangul letters, turned, flipped and stacked.", "Now Hangul becomes English: consonants and vowels are turned, flipped and stacked into capital letters. Type English and try it."],
    img: og("/totlliz/og-reverse.jpg"),
  },
  "/totlliz/gallery": {
    title: ["모두의 글자 · 토틀리즈 한글", "Everyone's letters: the TOTL LIZ gallery"],
    about: ["세계 여러 사람이 토틀리즈 한글로 만든 글자를 함께 보고, 좋아요와 의견을 나누는 곳입니다. 내가 만든 글자도 올릴 수 있습니다.", "Korean words that visitors made in TOTL LIZ. Look around, like and comment, and add your own."],
    img: og("/totlliz/og-gallery.jpg"),
  },
  "/totlliz/films": {
    title: ["토틀리즈 영상 · 토틀리즈 한글", "TOTL LIZ films"],
    about: ["영어 대문자로 지은 한글, 토틀리즈를 쇼츠와 긴 영상으로 보고 공유하세요. 처음부터 배우는 영상과 한국말로 하루가 있습니다.", "Short and long films about TOTL LIZ, Hangul built from English capitals: how to read it, a day in Korean, names, New Year wishes and more."],
    img: og("/totlliz/film/og-learn.jpg"),
    data: (l) => [{ "@type": "ItemList", itemListElement: FILMS.map((f, n) => ({ "@type": "ListItem", position: n + 1, name: f.title[i(l)], url: abs(at(`/totlliz/films/${f.id}`, l)) })) }],
  },
};

for (const f of FILMS) PAGES[`/totlliz/films/${f.id}`] = {
  title: [`${f.title[0]} · ${f.title[1]}`, `${f.title[1]} · TOTL LIZ film`], about: [`${f.about[0]} ${f.about[1]}`, `${f.about[1]} A film in TOTL LIZ, Hangul made of English capital letters.`], img: og(f.og),
  video: `/totlliz/film/${f.file}.mp4`,
  data: (l) => [{ ...film(l, f.title[i(l)], f.about[i(l)], `/totlliz/film/${f.file}.mp4`, `/totlliz/film/${f.file}.jpg`, f.sec, at(`/totlliz/films/${f.id}`, l)), width: f.tall ? 1080 : 1920, height: f.tall ? 1920 : 1080 }],
};

for (const s of SCRIPTS) if (!PAGES[s.href]) PAGES[s.href] = {
  title: [`다른 문자로 쓰는 한글: ${s.name[0]} · Hangul in ${s.name[1]}`, `Hangul written in ${s.name[1]}`],
  about: [`한글을 치면 ${s.name[0]}로 그려 줍니다. ${s.about[0]} ${s.about[1]}`, `Type Korean and see Hangul drawn with ${s.name[1]}. ${s.about[1]} A free web tool from TOTL LIZ.`],
  img: og(`/totlliz/scripts/og-${s.id}.jpg`),
};

// Chapters with a film are described by what the film says; the others by what the chapter holds.
const CHAPTER: Record<string, Two> = {
  cover: ["『한글정음』을 여는 글. 하늘, 사람, 땅에서 시작하는 한글 이야기로 들어갑니다.", "The opening of HANGUL, The Cosmic Philosophy: the story of Hangul begins with sky, person and earth."],
  "toc-intro": ["『한글정음』의 차례와 머리말. 책이 무엇을 어떤 차례로 풀어 가는지 봅니다.", "Contents and introduction: what the book explains, and in what order."],
  guide: ["『한글정음』을 읽는 데 필요한 일러두기. 책에서 쓰는 말과 표기를 풀이합니다.", "A guide to the words and notation used in the book."],
  "more-explain": ["『한글정음』 본문을 더 깊이 풀어 쓴 덧풀이. ㅇ과 ㆁ의 차이부터 다룹니다.", "Further explanation of the main text, starting with the difference between ㅇ and ㆁ."],
  "more-see": ["『한글정음』에 더한 그림과 자료 모음. 한글을 둘러싼 여러 이야기를 더 봅니다.", "Supplementary pictures and material on Hangul and its history."],
  origin: ["원, 세모, 네모에서 나온 한글의 원형을 그림으로 봅니다.", "The archetype of Hangul in pictures: letters that come from the circle, triangle and square."],
  art: ["한글의 꼴을 예술로 펼친 조산구의 한글아트를 봅니다.", "Hangul Art by Jo SanKu: the forms of Hangul unfolded as art."],
  ashimeu: ["혼자서 한글을 깨치는 ᄋᆞ시므(AhSiMeu). 세 점에서 낱자가 자라는 차례를 봅니다.", "AhSiMeu, a way to learn Hangul by yourself: watch the letters grow from three marks."],
  closing: ["한글 연혁과 참고 자료, 그리고 닫는 글.", "A timeline of Hangul, references and the closing words."],
};
const SEC: Record<string, number> = { circle: 38, final: 45, first: 64, initial: 35, jeong: 43, medial: 49, middle: 49, sejong: 46, unite: 40, usage: 55 };
for (const c of CHAPTERS) {
  const path = `/book/${c.slug}`, films = BOOK_FILMS[c.slug] ?? [];
  const say = CHAPTER[c.slug] ?? [0, 1].map((n) => films[0].points.map((p) => p[n]).reduce((a, x) => (a.length + x.length < 110 ? `${a} ${x}` : a))) as Two;
  PAGES[path] = {
    title: [`${c.koTitle} · ${c.enTitle}`, `${c.enTitle} · HANGUL, The Cosmic Philosophy`],
    about: [`${say[0]} 조산구의 『한글정음』 본문을 무료로 읽습니다.`, `${say[1]} Free to read, from Jo SanKu's book on Hunminjeongeum.`],
    img: films[0] ? [`/book-films/${films[0].key}_ko_h.jpg`, 1920, 1080] : PLAIN,
    data: (l) => [
      { "@type": "Chapter", name: l === "ko" ? c.koTitle : c.enTitle, url: abs(at(path, l)), inLanguage: l, position: +c.num + 1, isPartOf: { "@id": `${SITE}/book#${l}` }, author: ME, isAccessibleForFree: true },
      book(l),
      ...films.map((f) => film(l, f.title[i(l)], f.points.map((p) => p[i(l)]).join(" "), `/book-films/${f.key}_${l}_h.mp4`, `/book-films/${f.key}_${l}_h.jpg`, SEC[f.key], at(path, l))),
    ],
  };
}

/** <head> facts for one page in one language. */
export function meta(path: string, l: L = "ko"): Metadata {
  const p = PAGES[path], title = p.title[i(l)], description = p.about[i(l)], url = at(path, l), [image, width, height] = p.img;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    ...(p.keywords && { keywords: p.keywords }),
    alternates: { canonical: url, languages: { ko: path, en: at(path, "en"), "x-default": at(path, "en") } },
    openGraph: {
      title, description, url, siteName: "Hangul Love", locale: l === "ko" ? "ko_KR" : "en_US", type: p.video ? "video.other" : "website",
      images: [{ url: image, width, height, alt: title }], ...(p.video && { videos: [{ url: abs(p.video), type: "video/mp4" }] }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  } as Metadata;
}

const HOME: Two = ["한글.love", "Hangul Love"];
const crumb = (path: string, l: L) => (path === "/" ? HOME[i(l)] : PAGES[path].title[i(l)].split(" · ")[0]);

/** The same page for search engines and AI: what it is, where it sits and what it holds. */
export function pageData(path: string, l: L) {
  const p = PAGES[path], url = abs(at(path, l));
  const trail = ["/"];
  path.split("/").slice(1).reduce((a, s) => { const q = `${a}/${s}`; if (PAGES[q]) trail.push(q); return q; }, "");
  const list = [...new Set(trail)];
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": url, url, name: p.title[i(l)], description: p.about[i(l)], inLanguage: l, isPartOf: { "@id": `${SITE}/#site` }, author: ME, publisher: US, primaryImageOfPage: abs(p.img[0]), ...(list.length > 1 && { breadcrumb: { "@id": `${url}#trail` } }) },
    ...(list.length > 1 ? [{ "@type": "BreadcrumbList", "@id": `${url}#trail`, itemListElement: list.map((q, n) => ({ "@type": "ListItem", position: n + 1, name: crumb(q, l), item: abs(at(q, l)) })) }] : []),
    ...(p.data?.(l) ?? []),
  ] };
}

/** Who runs the site, on every page. */
export const SITE_DATA = { "@context": "https://schema.org", "@graph": [
  { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: "Hangul Love", alternateName: ["한글.love", "한글 러브", "hangul.love"], inLanguage: ["ko", "en"], description: PAGES["/"].about[1], creator: ME, publisher: US,
    potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE}/search?q={search_term_string}` }, "query-input": "required name=search_term_string" } },
  { "@type": "Person", "@id": ME["@id"], name: "Jo SanKu", alternateName: ["조산구", "Josanku", "JoSanKu"], jobTitle: ["Hangul artist", "CEO of Wehome"], url: `${SITE}/about`, sameAs: ["https://www.hangulart.com/profile", "https://www.hangulart.com", "https://x.com/JoSanKu"], affiliation: US },
  { "@type": "Organization", "@id": US["@id"], name: "Wehome", alternateName: "위홈", url: "https://www.wehome.me", logo: `${SITE}/wehome/logo-en.svg`, description: "A home-sharing platform in Korea. Hangul.love is its Social Value Creation project." },
] };
