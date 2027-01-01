/**
 * The introduction of TOTL LIZ as plain facts. It is rendered on the server, because most AI crawlers do not run
 * JavaScript and the designed introduction (intro.html) sits in an iframe. Letters follow `M` in tool.html: keep them in step.
 */
export type Lang = "ko" | "en";
type Two = Record<Lang, string>;

/** Hangul letter, English letters in reading order, how they are placed. */
export const LETTERS: [string, string, Two][] = [
  ["ㄱ", "L", { ko: "L을 뒤집음", en: "L upside down" }],
  ["ㄴ", "L", { ko: "L 그대로", en: "L as it is" }],
  ["ㄷ", "U", { ko: "U를 오른쪽으로 눕힘", en: "U turned a quarter to the right" }],
  ["ㄹ", "Z", { ko: "Z 그대로", en: "Z as it is" }],
  ["ㅁ", "D", { ko: "D 그대로", en: "D as it is" }],
  ["ㅂ", "A", { ko: "A를 뒤집음", en: "A upside down" }],
  ["ㅅ", "V", { ko: "V를 뒤집음", en: "V upside down" }],
  ["ㅇ", "O", { ko: "O 그대로", en: "O as it is" }],
  ["ㅈ", "K", { ko: "K를 오른쪽으로 눕힘", en: "K turned a quarter to the right" }],
  ["ㅊ", "T + V", { ko: "뒤집은 T 아래 뒤집은 V", en: "upside-down T above upside-down V" }],
  ["ㅋ", "L + I", { ko: "뒤집은 L에 눕힌 I", en: "upside-down L with I lying across it" }],
  ["ㅌ", "E", { ko: "E 그대로", en: "E as it is" }],
  ["ㅍ", "T + T + I", { ko: "나란한 T 둘 아래 눕힌 I", en: "two Ts side by side above I lying down" }],
  ["ㅎ", "T + O", { ko: "뒤집은 T 아래 O", en: "upside-down T above O" }],
  ["ㅏ", "T", { ko: "T를 왼쪽으로 눕힘", en: "T turned a quarter to the left" }],
  ["ㅑ", "F", { ko: "F 그대로", en: "F as it is" }],
  ["ㅓ", "T", { ko: "T를 오른쪽으로 눕힘", en: "T turned a quarter to the right" }],
  ["ㅕ", "F", { ko: "F를 뒤집음", en: "F upside down" }],
  ["ㅗ", "T", { ko: "T를 뒤집음", en: "T upside down" }],
  ["ㅛ", "F", { ko: "F를 왼쪽으로 눕힘", en: "F turned a quarter to the left" }],
  ["ㅜ", "T", { ko: "T 그대로", en: "T as it is" }],
  ["ㅠ", "F", { ko: "F를 오른쪽으로 눕힘", en: "F turned a quarter to the right" }],
  ["ㅡ", "I", { ko: "I를 눕힘", en: "I lying down" }],
  ["ㅣ", "I", { ko: "I 그대로", en: "I as it is" }],
];

export const WORDS: [string, string, Two][] = [
  ["한글", "TOTL LIZ", { ko: "이 글꼴의 이름", en: "Hangul, the Korean alphabet" }],
  ["안녕", "OTL LFO", { ko: "인사", en: "annyeong, hello" }],
  ["사랑해", "VT ZTO TOH", { ko: "사랑 고백", en: "saranghae, I love you" }],
  ["서울", "VT OTZ", { ko: "도시 이름", en: "Seoul" }],
];

export const STORY = {
  ko: {
    title: "토틀리즈 한글(TOTL LIZ)이란?",
    lead: "토틀리즈 한글(TOTL LIZ, TOTLLIZ)은 영문 대문자를 돌리고, 눕히고, 쌓아서 한글을 쓰는 글꼴이자 웹 도구입니다. 한글을 치면 바로 그 모양으로 바뀝니다. 한글 아티스트 조산구가 만들어 2027년 1월 1일 한글.love에 공개했습니다.",
    beautyT: "다른 글자로 써도 아름다운 한글",
    beauty: [
      "한글은 동그라미, 세모, 네모, 점, 선처럼 단순한 도형으로 이루어진 글자입니다. 그리고 이 낱자들을 한 칸에 모아씁니다. 첫소리, 가운뎃소리, 받침이 위아래와 옆으로 자리를 잡으면서, 글자 하나가 작은 그림처럼 짜입니다.",
      "그래서 낱자를 다른 것으로 바꾸어도 한글로 읽힙니다. 영문 T를 돌려 ㅗ를 놓고 O로 ㅇ을 놓아도, ㅇ 자리에 꽃이나 해를 넣어도 짜임이 남아 있기 때문입니다. 토틀리즈 한글은 다른 글자와 기호를 빌려 써도 아름다운, 한글의 조형미를 보여 줍니다.",
      "빌려 쓰는 글자는 영문 대문자에 머물지 않습니다. 일본 가나, 아랍, 히브리, 태국, 타밀, 데바나가리, 캐나다 원주민 글자, 그리고 ●▲■ 같은 도형으로도 한글을 씁니다. 세계의 문자가 저마다의 표정으로 한글을 그립니다.",
    ],
    lettersT: "어떤 영문이 어떤 한글이 되나요?",
    letters: "기본 닿소리 14자와 홀소리 10자, 모두 24자를 영문 대문자 12자(A D E F I K L O T U V Z)로 씁니다. T를 90도씩 돌리면 ㅏㅓㅗㅜ, F를 90도씩 돌리면 ㅑㅕㅛㅠ가 됩니다. ㅐ는 H로 쓰고, 나머지 겹글자는 기본 낱자를 모아 씁니다. 아래는 기본 모양이며, 도구에서 다른 영문으로 바꿀 수 있는 낱자도 있습니다.",
    lettersH: ["한글", "영문", "놓는 법"],
    wordsT: "한글 낱말을 쓰면 어떻게 되나요?",
    words: "쓰인 영문을 돌리기 전 모습으로 차례대로 적으면 다음과 같습니다. ‘한글’이 TOTL LIZ가 되어 이름도 여기서 나왔습니다.",
    wordsH: ["한글", "영문", "뜻"],
    faqT: "자주 묻는 것",
    faq: [
      ["로마자 표기법과 같은 것인가요?", "아닙니다. 로마자 표기는 소리를 옮겨 ‘한글’을 Hangul로 적습니다. 토틀리즈 한글은 모양을 빌려 영문 글자로 한글 자체를 그립니다. TOTL LIZ는 ‘토틀 리즈’라는 뜻의 영어가 아니라, 한글로 읽는 글자입니다."],
      ["어디에서 써 볼 수 있나요?", "hangul.love/totlliz 에서 로그인 없이 무료로 씁니다. 영문 글꼴 53가지와 한글 글꼴 8가지, 배치, 크기, 색, 바탕색을 고르고 그림으로 저장하거나 공유할 수 있습니다."],
      ["외국 이름도 쓸 수 있나요?", "hangul.love/totlliz/name 에서 이름을 소리 나는 대로 한글로 바꾼 뒤 토틀리즈 한글로 그려 줍니다."],
      ["예전에도 이런 작업이 있었나요?", "있었습니다. 조산구도 이전부터 영문 글자로 한글을 쓰는 시도를 해 왔고, 앞서 이런 작업을 한 작가로 부산에서 활동하는 설치미술작가 황지희가 있습니다. 2012년 4월, 영어 알파벳을 돌려 붙여 쓴 한글 문장이 지하도 벽에서 화제가 되었습니다. 토틀리즈 한글은 이 작품도 참고했습니다."],
      ["그림과 글꼴을 써도 되나요?", "소개 글, 그림, 한글표는 이름을 밝히고 고치지 않은 채 비상업적으로 나눌 수 있습니다(CC BY-NC-ND 4.0). 상업적으로 쓰려면 사전 서면 허가가 필요합니다. 글꼴 파일은 SIL Open Font License 1.1을 따릅니다."],
    ],
    makerT: "누가 만들었나요?",
    world: "세계 문자로 쓴 한글 보기",
    maker: "조산구(Jo SanKu, @josanku)는 한글 아티스트이자 『한글정음』의 지은이입니다. 글꼴 자체를 작품으로 빚는 일을 artgraphy(글빚음)라고 부르며, 토틀리즈 한글은 그 작품 가운데 하나입니다. 한글.love는 조산구가 대표로 있는 위홈의 사회적 가치 창출 프로젝트입니다.",
    go: "토틀리즈 한글 써 보기", other: "Read in English",
  },
  en: {
    title: "What is TOTL LIZ (토틀리즈 한글)?",
    lead: "TOTL LIZ, also written TOTLLIZ, is a typeface and free web tool that writes Hangul, the Korean alphabet, by turning, laying down and stacking capital letters from English fonts. Type Korean and it is drawn that way at once. Hangul artist Jo SanKu made it and released it on Hangul.love on January 1, 2027.",
    beautyT: "Hangul stays beautiful, even in borrowed letters",
    beauty: [
      "Hangul is built from simple geometric elements: circle, triangle, square, dot and line. Its letters are then gathered into a block. The first sound, the vowel and the final consonant take their places above, below and beside one another, so each syllable is composed like a small picture.",
      "That is why the parts can be swapped and the word can still be read. Turn a T to make ㅗ, set an O for ㅇ, or put a flower or a sun where ㅇ goes, and the composition holds. TOTL LIZ shows this beauty of form: Hangul can be drawn beautifully even with the letters and symbols of others.",
      "English capitals are only the beginning. Hangul can also be written with Japanese kana, Arabic, Hebrew, Thai, Tamil, Devanagari and Canadian Aboriginal syllabics, and with plain shapes such as ●▲■. Each script of the world gives Hangul a face of its own.",
    ],
    lettersT: "Which English letter becomes which Korean letter?",
    letters: "The 24 basic Hangul letters, 14 consonants and 10 vowels, are written with 12 capitals: A D E F I K L O T U V Z. Turn a T by quarter turns and it becomes ㅏ, ㅓ, ㅗ and ㅜ. Turn an F and it becomes ㅑ, ㅕ, ㅛ and ㅠ. The vowel ㅐ uses H, and other compound letters are put together from the basic ones. These are the default shapes; the tool offers other choices for some letters.",
    lettersH: ["Hangul", "English", "Placed as"],
    wordsT: "What do Korean words look like?",
    words: "Written out upright and in order, the English letters in each word are as follows. 한글 (Hangul) becomes TOTL LIZ, which is where the name comes from.",
    wordsH: ["Hangul", "English letters", "Meaning"],
    faqT: "Common questions",
    faq: [
      ["Is this romanization?", "No. Romanization spells the sound, so 한글 is written Hangul. TOTL LIZ borrows the shapes of English letters to draw the Korean letters themselves. The result is read as Korean, not as English."],
      ["Where can I try it?", "At hangul.love/totlliz, free and without signing in. Choose from 53 English fonts and 8 Hangul fonts, set the layout, size, color and background, then save or share the picture."],
      ["Can it write my name in Korean?", "Yes. At hangul.love/totlliz/name, a name is turned into Hangul by its sound and then drawn in TOTL LIZ."],
      ["Has anyone done this before?", "Yes. Jo SanKu had been trying to write Hangul with English letters for some time, and Hwang Jihee, an installation artist based in Busan, was among those who did so earlier. In April 2012 a Korean sentence made of turned English letters on an underpass wall drew wide attention. TOTL LIZ also drew on that work."],
      ["May I use the pictures and fonts?", "The texts, pictures and Hangul chart may be shared unchanged, with credit, for non-commercial purposes (CC BY-NC-ND 4.0). Commercial use requires prior written permission. The font files follow the SIL Open Font License 1.1."],
    ],
    makerT: "Who made it?",
    world: "See Hangul in the scripts of the world",
    maker: "Jo SanKu (조산구, @josanku) is a Hangul artist and the author of Hangul Jeongeum, published in English as HANGUL, The Cosmic Philosophy. Jo uses the word artgraphy for making a typeface itself a work of art, and TOTL LIZ is one such work. Hangul.love is a Social Value Creation project of Wehome, where Jo is CEO.",
    go: "Try TOTL LIZ", other: "한국어로 읽기",
  },
} as const;

const SITE = "https://hangul.love";
export const ABOUT: Two = { ko: "/totlliz/about", en: "/totlliz/about/en" };
export const ALTERNATES = { ko: ABOUT.ko, en: ABOUT.en, "x-default": ABOUT.en };

/** The same facts as the text on the page, for machines. */
export function storyData(lang: Lang) {
  const s = STORY[lang], maker = `${SITE}/#josanku`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "AboutPage", "@id": `${SITE}${ABOUT[lang]}`, url: `${SITE}${ABOUT[lang]}`, name: s.title, description: s.lead, inLanguage: lang, datePublished: "2027-01-01", mainEntity: { "@id": `${SITE}/totlliz#work` }, primaryImageOfPage: `${SITE}/totlliz/og-about.jpg` },
      { "@type": ["WebApplication", "CreativeWork"], "@id": `${SITE}/totlliz#work`, url: `${SITE}/totlliz`, name: "TOTL LIZ", alternateName: ["토틀리즈 한글", "토틀리즈", "TOTLLIZ"], description: s.lead, applicationCategory: "DesignApplication", operatingSystem: "Web", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "KRW" }, image: `${SITE}/totlliz/og.jpg`, datePublished: "2027-01-01", creator: { "@id": maker } },
      { "@type": "FAQPage", "@id": `${SITE}${ABOUT[lang]}#faq`, inLanguage: lang, mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      { "@type": "Person", "@id": maker, name: "Jo SanKu", alternateName: ["조산구", "Josanku"], url: `${SITE}/about`, sameAs: ["https://x.com/JoSanKu", "https://www.hangulart.com"], affiliation: { "@type": "Organization", name: "Wehome", alternateName: "위홈", url: "https://www.wehome.me" } },
    ],
  };
}
