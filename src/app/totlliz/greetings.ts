import { type Look } from "./themes";

const UPRIGHT = { lay: 0, same: false, oh: 0 } as const;

// One font each, so the visitor can compare fonts as well as words. Font names are those of the tool.
// The pictures in public/totlliz/cards follow this order; redraw them when a line changes.
export const NEW_YEAR: (Look & { en: string })[] = [
  { text: "새해 복 많이 \n받으세요\n2027", en: "Happy New Year 2027" },
  { text: "당신이\n있어서\n따뜻했어요", font: "Futura", ...UPRIGHT, col: 4, oh: 2, en: "You were there, and it was warm" },
  { text: "올해도\n나는\n네 편이야", font: "Bodoni", ...UPRIGHT, col: 0, en: "I am on your side this year too" },
  { text: "웃는 날이\n더 많기를", font: "Lobster", col: 2, oh: 1, en: "May you smile more often" },
  { text: "별처럼\n빛나는\n한 해", font: "Limelight", col: 4, oh: 6, en: "A year that shines like a star" },
  { text: "꽃길만\n걸으세요", font: "Abril", col: 2, oh: 5, en: "Walk only on flowers" },
  { text: "새해에도\n사랑해요", font: "Playfair", col: 5, oh: 2, en: "I love you in the new year too" },
  { text: "천천히\n가도\n괜찮아", font: "Poiret", ...UPRIGHT, col: 3, ink: "#1B3F94", en: "It is all right to go slowly" },
  { text: "지난 한 해\n고마웠어요", font: "Typewriter", ...UPRIGHT, col: 3, en: "Thank you for the past year" },
  { text: "네가\n나의\n새해야", font: "Rye", col: 5, oh: 3, en: "You are my new year" },
  { text: "다\n잘될 거야", font: "Oswald", ...UPRIGHT, col: 0, oh: 6, en: "Everything will be fine" },
  { text: "좋은 일만\n가득하기를", font: "Cinzel", ...UPRIGHT, col: 4, en: "May only good things fill your days" },
  { text: "보고 싶은\n얼굴\n꼭 만나요", font: "Almendra", col: 2, en: "Let us see the faces we miss" },
  { text: "너의 봄이\n되어 줄게", font: "Chancery", col: 4, oh: 3, en: "I will be your spring" },
  { text: "새날\n새 꿈\n새 마음", font: "Inline", ...UPRIGHT, col: 0, en: "New day, new dream, new heart" },
  { text: "늘\n건강하세요", font: "Slab", ...UPRIGHT, col: 2, oh: 1, en: "Always be healthy" },
  { text: "함께라서\n고마워요", font: "Courier", col: 5, oh: 2, en: "Thank you for being with me" },
  { text: "소원\n이루세요", font: "Shade", col: 2, en: "May your wish come true" },
  { text: "올해도\n잘 부탁해", font: "Helvetica", ...UPRIGHT, col: 5, oh: 1, en: "Looking forward to another year together" },
  { text: "엄마 아빠\n사랑해요", font: "Times", ...UPRIGHT, col: 0, oh: 2, en: "Mom and Dad, I love you" },
  { text: "다시\n시작하는\n우리", font: "Megrim", ...UPRIGHT, col: 3, en: "We begin again" },
  { text: "오늘도\n내일도\n행복", font: "Pixel", ...UPRIGHT, col: 5, oh: 6, en: "Happy today and tomorrow" },
  { text: "그대\n마음에\n해가 뜨길", font: "Blackletter", ...UPRIGHT, col: 3, ink: "#B0142B", oh: 6, en: "May the sun rise in your heart" },
  { text: "새해에는\n더 자주\n봐요", font: "Glitch", col: 4, oh: 5, en: "Let us meet more often this year" },
  { text: "너라는\n별을\n만난 해", font: "Codystar", ...UPRIGHT, col: 3, ink: "#1B3F94", oh: 6, en: "The year I met a star called you" },
  { text: "달콤한\n새해\n보내요", font: "Candy", col: 2, oh: 2, en: "Have a sweet new year" },
  { text: "몽글몽글\n설레는\n새해", font: "Bubbles", col: 5, oh: 1, en: "A new year that makes the heart flutter" },
  { text: "힘차게\n달려요", font: "Faster", ...UPRIGHT, col: 0, en: "Run with all your strength" },
  { text: "내 마음\n활짝\n피어나", font: "Cherry", col: 4, oh: 5, en: "My heart blooms wide open" },
  { text: "추억은\n오래오래", font: "Rampart", ...UPRIGHT, col: 2, oh: 3, en: "Memories last long" },
];

export const BIRTHDAY: (Look & { en: string })[] = [
  { text: "생일\n축하해", font: "Cherry", col: 5, oh: 5, en: "Happy birthday" },
  { text: "생일\n축하합니다", font: "Bodoni", ...UPRIGHT, col: 0, oh: 3, en: "Happy birthday (polite)" },
  { text: "태어나 줘서\n고마워", font: "Lobster", col: 2, oh: 2, en: "Thank you for being born" },
  { text: "오늘은\n네가\n주인공", font: "Limelight", col: 4, oh: 6, en: "Today is all about you" },
  { text: "생일 축하해\n사랑해", font: "Candy", col: 2, oh: 2, en: "Happy birthday, I love you" },
  { text: "네가 있어\n행복해", font: "Playfair", ...UPRIGHT, col: 0, oh: 1, en: "I am happy because of you" },
  { text: "꽃처럼\n예쁜 날", font: "Abril", col: 2, oh: 5, en: "A day as lovely as a flower" },
  { text: "소원\n빌었어?", font: "Codystar", ...UPRIGHT, col: 3, ink: "#1B3F94", oh: 6, en: "Did you make a wish?" },
  { text: "오늘\n미역국\n먹었어?", font: "Typewriter", ...UPRIGHT, col: 3, en: "Did you have your birthday seaweed soup?" },
  { text: "행복한\n하루\n보내", font: "Bubbles", col: 5, oh: 1, en: "Have a happy day" },
  { text: "매일이\n생일처럼", font: "Rampart", ...UPRIGHT, col: 2, oh: 3, en: "May every day be like a birthday" },
  { text: "케이크는\n내가 살게", font: "Helvetica", ...UPRIGHT, col: 5, oh: 1, en: "The cake is on me" },
  { text: "엄마\n낳아 줘서\n고마워요", font: "Times", ...UPRIGHT, col: 0, oh: 2, en: "Mom, thank you for giving me life" },
  { text: "첫돌을\n축하해요", font: "Chancery", col: 4, oh: 3, en: "Happy first birthday" },
  { text: "스무 살\n축하해", font: "Futura", ...UPRIGHT, col: 4, oh: 6, en: "Happy twentieth birthday" },
  { text: "오래오래\n건강하세요", font: "Cinzel", ...UPRIGHT, col: 4, en: "Stay healthy for many years" },
  { text: "늦었지만\n축하해", font: "Glitch", col: 4, oh: 1, en: "Late, but happy birthday" },
  { text: "내 친구\n최고야", font: "Oswald", ...UPRIGHT, col: 0, oh: 6, en: "My friend, you are the best" },
];
