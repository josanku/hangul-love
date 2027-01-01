// Letters drawn as in the book's 5×5 chart: a 100×100 box, strokes 20 wide, one color for each shape they come from.
export const SKY = "#0b24fb", PERSON = "#37801f", EARTH = "#e63323", NIEUN = "#a32015", GIYEOK = "#e9716d";

type Letter = { r: string; c: string; line?: string; fill?: string; rings?: [number, number, number][]; dots?: [number, number][] };

const bar = "M50 0V100", floor = "M0 50H100";
export const L: Record<string, Letter> = {
  ㅇ: { r: "– / ng", c: SKY, rings: [[50, 50, 40]] },
  ㅎ: { r: "h", c: SKY, line: "M50 0V20M0 30H100", rings: [[50, 70, 20]] },
  ㅅ: { r: "s", c: PERSON, fill: "M50 0 100 100H80L50 40 20 100H0Z" },
  ㅈ: { r: "j", c: PERSON, line: "M0 10H100", fill: "M50 20 100 100H80L50 50 20 100H0Z" },
  ㅊ: { r: "ch", c: PERSON, line: "M50 0V20M0 30H100", fill: "M38 40H62L100 100H80L50 52 20 100H0Z" },
  ㅁ: { r: "m", c: EARTH, line: "M10 10H90V90H10Z" },
  ㅂ: { r: "b", c: EARTH, line: "M10 0V100M90 0V100M10 30H90M10 90H90" },
  ㅍ: { r: "p", c: EARTH, line: "M0 10H100M0 90H100M30 10V90M70 10V90" },
  ㄴ: { r: "n", c: NIEUN, line: "M10 0V90H100" },
  ㄷ: { r: "d", c: NIEUN, line: "M100 10H10V90H100" },
  ㅌ: { r: "t", c: NIEUN, line: "M100 10H10V90H100M10 50H100" },
  ㄹ: { r: "r / l", c: NIEUN, line: "M0 10H90V50H10V90H100" },
  ㄱ: { r: "g", c: GIYEOK, line: "M0 10H90V100" },
  ㅋ: { r: "k", c: GIYEOK, line: "M0 10H90V100M0 50H90" },
  "ㆍ": { r: "ʌ", c: SKY, dots: [[50, 50]] },
  ㅣ: { r: "i", c: PERSON, line: bar },
  ㅏ: { r: "a", c: PERSON, line: bar, dots: [[70, 50]] },
  ㅓ: { r: "eo", c: PERSON, line: bar, dots: [[30, 50]] },
  ㅑ: { r: "ya", c: PERSON, line: bar, dots: [[70, 28], [70, 72]] },
  ㅕ: { r: "yeo", c: PERSON, line: bar, dots: [[30, 28], [30, 72]] },
  ㅡ: { r: "eu", c: EARTH, line: floor },
  ㅗ: { r: "o", c: EARTH, line: floor, dots: [[50, 30]] },
  ㅜ: { r: "u", c: EARTH, line: floor, dots: [[50, 70]] },
  ㅛ: { r: "yo", c: EARTH, line: floor, dots: [[28, 30], [72, 30]] },
  ㅠ: { r: "yu", c: EARTH, line: floor, dots: [[28, 70], [72, 70]] },
};

/** One letter with its Roman letters below. */
export function Jamo({ k, size = 44 }: { k: string; size?: number }) {
  const l = L[k];
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg viewBox="0 0 100 100" role="img" aria-label={k} style={{ width: size, height: size, display: "block" }}>
        {l.fill && <path d={l.fill} fill={l.c} />}
        {l.line && <path d={l.line} fill="none" stroke={l.c} strokeWidth="20" />}
        {l.rings?.map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} fill="none" stroke={l.c} strokeWidth="20" />)}
        {l.dots?.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r={k === "ㆍ" ? 14 : 11} fill={SKY} />)}
      </svg>
      <span lang="en" style={{ fontSize: "0.9rem", lineHeight: 1.2, color: "#444", whiteSpace: "nowrap" }}>{l.r}</span>
    </span>
  );
}

const SHAPES = [
  <circle key="c" cx="50" cy="50" r="42" fill="none" stroke={SKY} strokeWidth="12" />,
  <path key="t" d="M50 12 92 92H8Z" fill="none" stroke={PERSON} strokeWidth="12" />,
  <path key="s" d="M10 10H90V90H10Z" fill="none" stroke={EARTH} strokeWidth="12" />,
];
/** 0 circle (heaven), 1 triangle (human), 2 square (earth). */
export function Shape({ i, size = 72 }: { i: number; size?: number }) {
  return <svg viewBox="0 0 100 100" aria-hidden="true" style={{ width: size, height: size, display: "block", flex: "none" }}>{SHAPES[i]}</svg>;
}
