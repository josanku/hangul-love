import { useLang } from "@/lib/i18n";
import WehomeLogo from "./WehomeLogo";

const draw = { display: "block", overflow: "visible", height: 26, width: 22.6 } as const;

/** ᄋᆞ시므, powered by Wehome. Drawn as shapes, because many fonts break the old vowel ㆍ. Same as the signature on hangulart.com: blue, green and red on light, white on dark (.sig in globals.css). */
export default function Signature() {
  const ko = useLang().lang === "ko";
  return (
    <div dir="ltr" className="sig" style={{ display: "flex", flexWrap: "wrap", gap: "4px 10px", alignItems: "center", justifyContent: "flex-start" }}>
      <a href={`https://www.hangulart.com/ahsimeu${ko ? "" : "/en"}`} style={{ display: "inline-flex", minHeight: 44, alignItems: "center", color: "inherit" }}>
        <span role="img" aria-label="ᄋᆞ시므" style={{ display: "inline-flex", gap: 4.2 }}>
          <svg viewBox="0 0 120 138" aria-hidden style={draw}><circle cx="60" cy="52" r="40" fill="none" stroke="currentColor" strokeWidth="13" /><circle cx="60" cy="122" r="11" fill="currentColor" /></svg>
          <svg viewBox="0 0 120 138" aria-hidden style={draw}><path d="M50 14 92 92H8Z" fill="none" stroke="currentColor" strokeWidth="13" /><path d="M113 4V134" stroke="currentColor" strokeWidth="13" /></svg>
          <svg viewBox="0 0 120 138" aria-hidden style={draw}><rect x="26" y="12" width="68" height="68" fill="none" stroke="currentColor" strokeWidth="13" /><path d="M4 118H116" stroke="currentColor" strokeWidth="13" /></svg>
        </span>
      </a>
      <span style={{ fontSize: 15, lineHeight: 1 }}>powered by</span>
      <a href="https://www.wehome.me" target="_blank" rel="noopener" style={{ display: "inline-flex", minHeight: 44, alignItems: "center" }}><WehomeLogo height={42} /></a>
    </div>
  );
}
