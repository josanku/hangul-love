type Two = [ko: string, en: string];
export type Script = { id: string; href: string; src: string; name: Two; about: Two; trial?: boolean };

const board = (id: string, name: Two, about: Two, trial = true): Script => ({ id, href: `/totlliz/scripts/${id}`, src: `/totlliz/scripts/${id}.html`, name, about, trial });

/** Hangul drawn with the letters of other scripts. Everything here sits behind one menu item; `trial` boards still need a reader of that script to check them. */
export const SCRIPTS: Script[] = [
  board("kana", ["일본 가나", "Japanese kana"], ["가타카나와 히라가나로 한글을 씁니다.", "Hangul written with katakana and hiragana."], false),
  board("arabic", ["아랍 글자", "Arabic"], ["ل(람)을 돌리면 ㄱ과 ㄴ이 됩니다.", "Turn ل (lam) and it becomes ㄱ and ㄴ."]),
  board("hebrew", ["히브리 글자", "Hebrew"], ["하느님의 이름에 쓰이는 글자는 쓰지 않습니다.", "Letters used in the names of God are left out."]),
  board("thai", ["태국 글자", "Thai"], ["ม은 ㅁ과 소리까지 닮았습니다.", "ม even sounds like ㅁ."]),
  board("tamil", ["타밀 글자", "Tamil"], ["ட는 그대로 ㄴ입니다.", "ட is ㄴ just as it is."]),
  board("devanagari", ["데바나가리(힌디어)", "Devanagari (Hindi)"], ["ठ는 그대로 ㅎ, ट는 그대로 ㅌ입니다.", "ठ is ㅎ and ट is ㅌ just as they are."]),
  board("syllabics", ["캐나다 원주민 글자", "Canadian Aboriginal syllabics"], ["하나도 돌리지 않고 한글을 모두 씁니다.", "Every Hangul letter, without turning any."]),
  board("shapes", ["유니코드 도형", "Unicode shapes"], ["●는 ㅇ, ▲는 ㅅ, ■는 ㅁ. 글자로 복사해서 쓸 수 있습니다.", "● is ㅇ, ▲ is ㅅ, ■ is ㅁ. You can copy it as text."], false),
  { id: "hanja", href: "/totlliz/hanja", src: "/totlliz/hanja/index.html", name: ["토틀리즈 한자: 한자의 획을 영문 대문자로 쓰기", "TOTL LIZ Hanja: Chinese characters written with English capitals"], about: ["한글이 아니라 한자를 씁니다.", "Chinese characters instead of Hangul."] },
  { id: "reverse", href: "/totlliz/reverse", src: "/totlliz/reverse.html", name: ["거꾸로 토틀리즈: 한글 낱자로 영어 쓰기", "TOTL LIZ in reverse: English written in Hangul letters"], about: ["이번에는 한글 낱자가 영어가 됩니다.", "This time Hangul letters become English."] },
];
