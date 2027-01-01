import { type Look } from "../themes";

// "{}" is the name, "{아}" the name with the ending used to call someone.
type Line = [text: string, en: string, style: Omit<Look, "text">];
const UP = { lay: 0, same: false, oh: 0 } as const;
export const LINES: { ko: string; en: string; list: Line[] }[] = [
  { ko: "응원 팻말", en: "Cheering signs", list: [
    ["{}\n사랑해", "I love you", { font: "Lobster", col: 12, oh: 2 }],
    ["{아}\n여기 봐 줘", "Look over here", { font: "Rye", col: 5, oh: 1 }],
    ["{}\n최고야", "You are the best", { font: "Limelight", col: 4, oh: 6 }],
    ["{}\n꽃길만 걷자", "May your path be all flowers", { font: "Abril", col: 7, oh: 5 }],
    ["너라서\n고마워\n{}", "Thank you for being you", { font: "Bodoni", ...UP, col: 0 }],
    ["{}\n내 심장\n가져가", "Take my heart", { font: "Cherry", col: 5, oh: 2 }],
    ["웃어 줘\n{}", "Smile for me", { font: "Bubbles", col: 5, oh: 1 }],
    ["{}\n나의 별", "My star", { font: "Codystar", ...UP, col: 3, ink: "#1B3F94", oh: 6 }],
    ["오늘도\n빛나\n{}", "You shine today too", { font: "Futura", ...UP, col: 4, oh: 6 }],
    ["{}\n보고 싶었어", "I missed you", { font: "Candy", col: 12, oh: 2 }],
    ["우리가\n지켜 줄게\n{}", "We will protect you", { font: "Oswald", ...UP, col: 0 }],
    ["{}\n영원히 함께", "Together forever", { font: "Playfair", ...UP, col: 0, oh: 2 }],
  ] },
  { ko: "새해 인사", en: "New Year", list: [
    ["{}\n새해 복\n많이 받아", "Happy New Year", { col: 5, oh: 3 }],
    ["{}\n올해도\n네 편이야", "On your side this year too", { font: "Bodoni", ...UP, col: 0 }],
    ["새해에도\n빛나 줘\n{}", "Keep shining this year", { font: "Limelight", col: 4, oh: 6 }],
    ["{}\n아프지 말고\n건강해", "Stay well and healthy", { font: "Slab", ...UP, col: 6, oh: 1 }],
    ["새해 첫 응원은\n{}", "My first cheer of the year is for you", { font: "Oswald", ...UP, col: 0, oh: 6 }],
    ["{}\n올해도\n함께 걷자", "Let us walk together again", { font: "Typewriter", ...UP, col: 3 }],
    ["{}\n새해에도\n사랑해", "I love you in the new year too", { font: "Lobster", col: 12, oh: 2 }],
    ["{}\n좋은 꿈\n꾸는 한 해", "A year of good dreams", { font: "Abril", col: 7, oh: 5 }],
  ] },
  { ko: "생일 축하", en: "Birthday", list: [
    ["{}\n생일 축하해", "Happy birthday", { font: "Cherry", col: 5, oh: 5 }],
    ["{}\n태어나 줘서\n고마워", "Thank you for being born", { font: "Lobster", col: 12, oh: 2 }],
    ["오늘은\n{}의 날", "Today is your day", { font: "Limelight", col: 4, oh: 6 }],
    ["{아}\n네가 있어\n행복해", "I am happy because of you", { font: "Playfair", ...UP, col: 0, oh: 1 }],
    ["생일 축하해\n사랑해\n{}", "Happy birthday, I love you", { font: "Candy", col: 12, oh: 2 }],
    ["{}\n매일이\n생일이길", "May every day be your birthday", { font: "Rampart", ...UP, col: 8, oh: 3 }],
    ["우리의 봄\n{}", "You are our spring", { font: "Chancery", col: 4, oh: 3 }],
    ["{}\n미역국\n먹었어?", "Did you have your birthday seaweed soup?", { font: "Typewriter", ...UP, col: 3 }],
  ] },
];
