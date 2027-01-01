import { useLang } from "@/lib/i18n";

const draw = { display: "block", overflow: "visible", height: 26, width: 22.6 } as const;

/** ᄋᆞ시므, powered by Wehome. Drawn as shapes, because many fonts break the old vowel ㆍ. Takes the color of the text around it. */
export default function Signature() {
  const ko = useLang().lang === "ko";
  return (
    <a href={`https://www.hangulart.com/ahsimeu${ko ? "" : "/en"}`} style={{ display: "inline-flex", minHeight: 44, flexWrap: "wrap", gap: "6px 14px", alignItems: "center", color: "inherit", textDecoration: "none" }}>
      <span role="img" aria-label="ᄋᆞ시므" style={{ display: "inline-flex", gap: 4.2, direction: "ltr" }}>
        <svg viewBox="0 0 120 138" aria-hidden style={draw}><circle cx="60" cy="52" r="40" fill="none" stroke="currentColor" strokeWidth="13" /><circle cx="60" cy="122" r="11" fill="currentColor" /></svg>
        <svg viewBox="0 0 120 138" aria-hidden style={draw}><path d="M50 14 92 92H8Z" fill="none" stroke="currentColor" strokeWidth="13" /><path d="M113 4V134" stroke="currentColor" strokeWidth="13" /></svg>
        <svg viewBox="0 0 120 138" aria-hidden style={draw}><rect x="26" y="12" width="68" height="68" fill="none" stroke="currentColor" strokeWidth="13" /><path d="M4 118H116" stroke="currentColor" strokeWidth="13" /></svg>
      </span>
      <span dir="ltr">powered by <strong style={{ fontSize: "1.5em", fontWeight: 800, lineHeight: 1, color: "var(--ink)", marginLeft: 3 }}>{ko ? "위홈" : "Wehome"}</strong></span>
    </a>
  );
}
