import EX from "./examples.json";

const EN: Record<string, string> = {
  새우: "shrimp", 뒤웅박: "gourd bowl", 갈대: "reed", 종이: "paper", 부엉이: "owl", 뱀: "snake", 아우: "younger sibling", 느시: "great bustard", 턱: "chin", 팥: "red bean", 다리: "bridge", 가래나무: "walnut tree", 호미: "hoe", 사슴: "deer", 부엌: "kitchen", 샘: "spring of water", 달: "moon", 파리: "fly", 굼벵이: "grub", 올챙이: "tadpole", 남생이: "pond turtle", 땅: "earth", 짝: "one of a pair", 틈: "gap", 사람: "person", "닭의 때, 유시": "the hour of the Rooster", 마음: "heart, mind", 가을: "autumn", 하늘: "sky", 바람: "wind", 바다: "sea", 강: "river", 시골: "countryside", 서울: "the capital, Seoul", 고와: "lovely", 더워: "hot", 뜻: "meaning", 쌀: "rice", 꿈: "dream", 딸: "daughter", 아들: "son", 닭: "chicken", 말: "horse", 나물: "greens", 처음: "beginning", 사이: "between",
  "나라의 말이 중국과 달라": "The speech of our country differs from that of China",
  "글자로 서로 통하지 아니하니": "and does not flow through its letters",
  "이런 까닭으로 어리석은 백성이": "For this reason the simple people",
  "말하고자 하는 바가 있어도": "though they have something to say",
  "마침내 제 뜻을": "in the end their own meaning",
  "능히 펴지 못하는 사람이 많다": "many are not able to express",
  "내 이를 가엾이 여겨": "I feel pity for this",
  "새로 스물여덟 글자를 만드니": "and have newly made twenty-eight letters",
  "사람마다 하여금": "so that every person",
  "쉬이 익혀 날마다 씀에": "may learn them easily and use them every day",
  "편안하게 하고자 할 따름이다": "in comfort. That is all I wish",
  "뿌리 깊은 나무는 바람에 아니 흔들리므로": "A tree with deep roots is not shaken by the wind",
  "꽃 좋고 열매 많으니": "its flowers are fine and its fruit is plentiful",
  "샘이 깊은 물은 가뭄에 아니 그치므로": "Water from a deep spring does not dry up in drought",
  "내가 되어 바다에 가니": "it becomes a stream and goes to the sea",
  "어찌 다 사뢰리": "how could I tell it all",
  "눈에 보는가 여기소서": "think of it as seen with your eyes",
  "귀에 듣는가 여기소서": "think of it as heard with your ears",
};
const SRC: Record<string, string> = {
  "훈민정음 해례본": "Hunminjeongeum Haerye, 1446", "15세기 낱말": "a 15th-century word", "훈민정음 언해 서문": "Preface to the Hunminjeongeum in Korean",
  "용비어천가 2장": "Songs of the Dragons, verse 2", "월인천강지곡 첫째": "Songs of the Moon on a Thousand Rivers, 1", "월인천강지곡 둘째": "Songs of the Moon on a Thousand Rivers, 2",
};

export type Example = { text: string; /** The meaning alone, in English. */ mean: string; /** The same in the Korean of today. */ now: string; src: [ko: string, en: string] };
const make = (rows: string[][]): Example[] => rows.map(([text, m, s]) => ({ text, mean: EN[m] ?? "", now: m, src: [s, SRC[s] ?? s] }));
export const WORDS = make(EX.w), LINES = make(EX.s);
