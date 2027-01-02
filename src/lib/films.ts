// Every TOTL LIZ film. Each one has its own address, /totlliz/films/<id>, so a shared link opens that film
// with its own preview picture. To add a film: put <file>.mp4 and .jpg in public/totlliz/film, then add a line here.
export type T2 = [ko: string, en: string];
export type Film = {
  id: string;
  title: T2;
  about: T2;
  /** public/totlliz/film/<file>.mp4 and .jpg */
  file: string;
  tall: boolean;
  sec: number;
  /** Link preview, 1200 x 630 */
  og: string;
};

const f = (id: string, file: string, tall: boolean, sec: number, og: string, title: T2, about: T2): Film => ({ id, file, tall, sec, og, title, about });
const card = (n: string) => `/totlliz/film/og-${n}.jpg`;

export const FILMS: Film[] = [
  f("only", "only-ko", false, 50, card("only"), ["세상에 하나뿐인 글자", "A letter like no other (Korean)"], ["글꼴, 그림, 놓는 법을 바꾸면 같은 말도 저마다 다른 글자가 됩니다.", "Change the font, the pictures and the layout, and the same word is never the same twice. Narrated in Korean."]),
  f("only-en", "only-en", false, 50, card("only"), ["세상에 하나뿐인 글자 (영어)", "A letter like no other"], ["글꼴, 그림, 놓는 법을 바꾸면 같은 말도 저마다 다른 글자가 됩니다. 영어 영상입니다.", "Change the font, the pictures and the layout, and the same word is never the same twice."]),
  f("voice", "voice", true, 30, card("voice"), ["같은 말, 다른 목소리", "One word, many voices"], ["‘보고 싶어’ 하나를 글꼴만 바꿔 써 봅니다. 편지처럼, 수줍게, 온 동네 들리게.", "“I miss you”, said in eight English fonts: as a letter, shyly, so the whole town hears."]),
  f("names", "names", true, 33, card("names"), ["내 이름을 한글로", "Your name in Hangul"], ["Mia, Noah, Sofia. 외국 이름을 한글로 쓰고, 그 한글을 영어 대문자로 짓습니다.", "Mia, Noah, Sofia: names written in Hangul, and that Hangul built from English capitals."]),
  f("pictures", "pictures", true, 30, card("pictures"), ["글자가 그림이 되면", "When letters turn into pictures"], ["O가 웃고, V가 산이 되고, D는 선물 상자가 됩니다.", "The O smiles, the V becomes a mountain and the D a gift box."]),
  f("twelve", "twelve", true, 36, card("twelve"), ["열두 글자면 됩니다", "Twelve letters are enough"], ["알파벳 열두 글자를 돌리고 쌓아 한글 스물네 자를 만듭니다.", "Turn and stack twelve English letters and you get all 24 letters of Hangul."]),
  f("learn", "learn", false, 192, card("learn"), ["처음부터 배우는 토틀리즈 한글", "Learn to read TOTL LIZ"], ["홀소리, 닿소리, 쌓기, 읽기, 글꼴과 꾸미기까지 차례로 보여 줍니다.", "Vowels, consonants, stacking, reading, fonts and styling, one step at a time."]),
  f("day", "day-wide", false, 88, card("day"), ["한국말로 하루", "A day in Korean"], ["‘잘 잤어?’부터 ‘잘 자’까지, 하루 동안 주고받는 한국말 아홉 마디.", "Nine things Koreans say from morning to night, from “Did you sleep well?” to “Good night”."]),
  f("day-tall", "day-tall", true, 88, card("day"), ["한국말로 하루 (세로)", "A day in Korean (tall)"], ["‘잘 잤어?’부터 ‘잘 자’까지, 하루 동안 주고받는 한국말 아홉 마디.", "Nine things Koreans say from morning to night, from “Did you sleep well?” to “Good night”."]),
  f("intro", "intro", false, 63, "/totlliz/film/intro.jpg", ["1분 소개", "One-minute introduction"], ["토틀리즈 한글이 무엇인지 1분에 보여 줍니다.", "What TOTL LIZ is, in one minute."]),
  f("read", "short1", true, 20, "/totlliz/og.jpg", ["이 영어, 읽히나요?", "Can you read this English?"], ["영어처럼 보이는 글자가 돌아가면 한글이 됩니다.", "It looks like English until the letters turn."]),
  f("one-t", "short2", true, 22, "/totlliz/og.jpg", ["T 하나를 돌리면", "Turn a single T"], ["T 하나로 홀소리 넷을 만듭니다.", "One T makes four vowels."]),
  f("wishes", "short3", true, 22, "/totlliz/og-newyear.jpg", ["영어로 쓴 새해 인사", "New Year wishes in English letters"], ["영어 대문자로 지은 새해 인사입니다.", "Korean New Year wishes built from English capitals."]),
  f("newyear", "newyear-wide", false, 41, "/totlliz/og-newyear.jpg", ["새해 복 많이 받으세요", "Happy New Year in Korean"], ["토틀리즈 한글로 전하는 새해 인사 가로 영상입니다.", "New Year greetings in TOTL LIZ, wide."]),
  f("newyear-tall", "newyear-tall", true, 30, "/totlliz/og-newyear.jpg", ["새해 복 많이 받으세요 (세로)", "Happy New Year in Korean (tall)"], ["토틀리즈 한글로 전하는 새해 인사 세로 영상입니다.", "New Year greetings in TOTL LIZ, tall."]),
  f("oxford", "oed-wide", false, 32, "/totlliz/og-oed.jpg", ["옥스퍼드 사전 속 한국말", "Korean words in the Oxford dictionary"], ["옥스퍼드 영어사전에 오른 한국말을 토틀리즈 한글로 씁니다.", "Korean words in the Oxford English Dictionary, written in TOTL LIZ."]),
  f("oxford-tall", "oed-tall", true, 32, "/totlliz/og-oed.jpg", ["옥스퍼드 사전 속 한국말 (세로)", "Korean words in the Oxford dictionary (tall)"], ["옥스퍼드 영어사전에 오른 한국말을 토틀리즈 한글로 씁니다.", "Korean words in the Oxford English Dictionary, written in TOTL LIZ."]),
  ...([["bts", "방탄소년단", "BTS", 28], ["blackpink", "블랙핑크", "BLACKPINK", 27], ["straykids", "스트레이 키즈", "Stray Kids", 29], ["newjeans", "뉴진스", "NewJeans", 28]] as const).map(([id, ko, en, sec]) =>
    f(`idol-${id}`, `idol-${id}`, true, sec, "/totlliz/og-idol.jpg", [`${ko}에게 새해 인사`, `New Year wishes to ${en}`], ["팬이 마음을 전하도록 만든 영상입니다. 가수나 소속사와 관계가 없습니다.", "Made for fans to send their love. Not affiliated with the artists or their agencies."])),
];

export const filmOf = (file: string) => FILMS.find((x) => x.file === file);
/** 88 → 1:28 */
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
