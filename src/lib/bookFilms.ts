// Short films made from 『한글정음』, shown on the chapter pages (/book/[slug]).
// Files: public/book-films/<key>_<ko|en>_<h|v>.mp4 and .jpg (h = wide, v = vertical short).
export type T2 = [ko: string, en: string];
export type BookFilm = { key: string; title: T2; page: [ko: number, en: number]; points: T2[] };

export const BOOK_FILMS: Record<string, BookFilm[]> = {
  "hunmin-sejong": [
    { key: "sejong", title: ["세종의 뜻", "King Sejong's wish"], page: [13, 13], points: [
      ["1443년 겨울에 만들고 1446년에 풀이와 함께 펴냈습니다.", "Created in the winter of 1443 and published with its explanation in 1446."],
      ["나라말이 중국과 달라 한자로는 통할 수 없었습니다.", "Korean was different from Chinese, so Chinese characters could not carry it."],
      ["첫소리 열일곱, 가운뎃소리 열하나로 스물여덟 자입니다.", "Seventeen initial sounds and eleven medial sounds make twenty-eight letters."],
      ["누구나 쉽게 익혀 날마다 편하게 쓰기를 바랐습니다.", "Sejong hoped anyone could learn it easily and use it every day."],
    ] },
  ],
  principles: [
    { key: "first", title: ["창제 원리 · 첫소리", "How the consonants were made"], page: [64, 73], points: [
      ["닿소리는 소리 내는 곳을 본떴습니다. ㅇ 목구멍, ㄱ 혀뿌리, ㄴ 혀, ㅅ 이, ㅁ 입.", "The consonants picture where the sound is made: ㅇ throat, ㄱ tongue root, ㄴ tongue, ㅅ tooth, ㅁ mouth."],
      ["다섯 자리는 물, 나무, 불, 쇠, 흙과 짝을 이룹니다.", "The five places pair with water, wood, fire, metal and earth."],
      ["획을 더하면 소리가 세집니다. ㄹ은 예외입니다.", "Add a stroke and the sound grows stronger. ㄹ is an exception."],
      ["나란히 둘을 쓰면 된소리입니다. ㄲ ㄸ ㅃ ㅆ ㅉ", "Two side by side make a tense sound: ㄲ ㄸ ㅃ ㅆ ㅉ"],
    ] },
    { key: "middle", title: ["창제 원리 · 가운뎃소리", "How the vowels were made"], page: [93, 107], points: [
      ["둥근 점은 하늘, 누운 선은 땅, 서 있는 선은 사람입니다.", "The dot is heaven, the flat line is earth and the standing line is a person."],
      ["땅 위로 해가 뜨면 ㅗ, 땅 아래로 지면 ㅜ.", "The sun above the earth is ㅗ. Below the earth it is ㅜ."],
      ["하늘이 사람 바깥에 있으면 ㅏ, 안쪽이면 ㅓ.", "Heaven outside the person is ㅏ. Inside it is ㅓ."],
      ["점이 둘이면 ㅛ ㅑ ㅠ ㅕ. 모두 ㅣ에서 시작하는 소리입니다.", "Two dots make ㅛ ㅑ ㅠ ㅕ, which all begin with an ㅣ sound."],
    ] },
    { key: "circle", title: ["창제 원리 · 첫가끝의 어울림", "How the three sounds unite"], page: [121, 139], points: [
      ["첫소리에서 피어나 가운뎃소리로 이어지고 끝소리에서 멈춥니다.", "The sound opens with the first letter, carries on through the middle and rests at the last."],
      ["끝소리 글자는 따로 만들지 않고 첫소리 글자를 다시 씁니다.", "No new letters were made for endings. The first-sound letters are used again."],
      ["겨울이 지나면 다시 봄이 오는 것과 같은 이치입니다.", "It follows the same pattern as spring returning after winter."],
    ] },
  ],
  initials: [
    { key: "initial", title: ["첫소리글자 풀이", "The initial consonants"], page: [149, 171], points: [
      ["첫소리 하나만 바꿔도 말이 달라집니다. 달, 말, 발, 칼, 팔", "Change only the first sound and you get a new word: dal, mal, bal, kal, pal."],
      ["첫소리는 소리의 시작이라 소리의 어머니라고도 부릅니다.", "The initial starts the sound, so it is called the mother of sounds."],
      ["스물세 첫소리가 소리 내는 곳에 따라 모입니다.", "Twenty-three initials are grouped by where they are made."],
    ] },
  ],
  medials: [
    { key: "medial", title: ["가운뎃소리글자 풀이", "The medial vowels"], page: [155, 179], points: [
      ["ㅗ와 ㅏ는 맑고 가벼운 소리, ㅜ와 ㅓ는 어둡고 무거운 소리입니다.", "ㅗ and ㅏ sound clear and light. ㅜ and ㅓ sound dark and heavy."],
      ["밝은 소리는 밝은 소리끼리, 어두운 소리는 어두운 소리끼리 어울립니다.", "Bright vowels join with bright ones, and dark with dark."],
      ["ㅣ는 어느 소리와도 어울려 새 홀소리 열넷을 만듭니다.", "ㅣ gets along with every vowel and makes fourteen new ones."],
      ["가운뎃소리가 첫소리와 끝소리를 이어야 온전한 소리가 됩니다.", "The middle vowel links the first and last sounds and makes the syllable whole."],
    ] },
  ],
  finals: [
    { key: "final", title: ["끝소리글자 풀이", "The final consonants"], page: [167, 193], points: [
      ["받침 소리는 ㄱ ㆁ ㄷ ㄴ ㅂ ㅁ ㅅ ㄹ 여덟이면 충분합니다.", "Eight endings are enough: ㄱ ㆁ ㄷ ㄴ ㅂ ㅁ ㅅ ㄹ."],
      ["느린 소리와 빠른 소리가 짝입니다. ㆁ과 ㄱ, ㄴ과 ㄷ, ㅁ과 ㅂ", "Slow and quick endings come in pairs: ㆁ and ㄱ, ㄴ and ㄷ, ㅁ and ㅂ."],
      ["한자음의 ㄷ 받침은 가벼워져 ㄹ이 되었습니다.", "In words of Chinese origin, the final t softened into l."],
      ["비어 있는 ㅇ은 끝에 쓰지 않아도 됩니다.", "The empty ㅇ need not be written at the end."],
    ] },
  ],
  harmony: [
    { key: "unite", title: ["첫가끝 이룸 풀이", "Building the syllable"], page: [179, 207], points: [
      ["첫소리, 가운뎃소리, 끝소리가 모여 온글자 하나가 됩니다.", "A first, a middle and a last sound come together as one block."],
      ["ㆍ ㅡ ㅗ ㅜ ㅛ ㅠ는 첫소리 아래에, ㅣ ㅏ ㅓ ㅑ ㅕ는 오른쪽에 씁니다.", "ㆍ ㅡ ㅗ ㅜ ㅛ ㅠ go below the first sound. ㅣ ㅏ ㅓ ㅑ ㅕ go to its right."],
      ["닿소리는 셋까지 나란히 쓸 수 있었습니다.", "Up to three consonants could stand side by side."],
      ["글자 왼쪽의 점은 높낮이입니다. 없으면 낮고, 하나면 높고, 둘이면 올라갑니다.", "Dots on the left show pitch: none is low, one is high, two is rising."],
    ] },
  ],
  usage: [
    { key: "usage", title: ["낱글자 쓰임", "Words written in the new letters"], page: [197, 227], points: [
      ["보기로 든 낱말은 모두 아흔넷입니다.", "The book of 1446 gives ninety-four example words."],
      ["납은 원숭이, 부헝은 부엉이, 두텁은 두꺼비입니다.", "납 is a monkey, 부헝 an owl and 두텁 a toad."],
      ["콩, 별, 벌, 논, 밥, 손은 지금도 그대로 씁니다.", "콩, 별, 벌, 논, 밥 and 손 are still the same today."],
    ] },
  ],
  "jeong-inji": [
    { key: "jeong", title: ["맺음말 · 정인지", "Afterword by Jeong In-ji"], page: [213, 243], points: [
      ["남의 글자로 우리말을 적는 일은 모난 자루를 둥근 구멍에 끼우는 것 같았습니다.", "Writing Korean with borrowed characters was like a square peg in a round hole."],
      ["슬기로우면 아침 한나절, 더디어도 열흘이면 배웁니다.", "The quick learn it in a morning, the slow within ten days."],
      ["바람 소리, 학 울음, 닭 울음, 개 짖는 소리까지 적을 수 있습니다.", "It can write the wind, a crane, a rooster and even a barking dog."],
      ["집현전 학자 여덟 사람이 풀이를 썼습니다.", "Eight scholars of the Hall of Worthies wrote the explanation."],
    ] },
  ],
};
