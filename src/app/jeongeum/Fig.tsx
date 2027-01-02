import type { Bit } from "@/lib/jeongeum";

// The five colors of 59 Seconds: throat blue, tooth green, lips red, tongue yellow, back of the tongue violet.
const C = { b: "#1590EA", g: "#12924A", r: "#E5322D", y: "#F5B400", p: "#7A3CC8" };
const SHAPE: Record<string, React.ReactNode> = {
  o: <circle cx="50" cy="50" r="42" />,
  t: <path d="M50 8 94 92H6Z" />,
  s: <rect x="10" y="10" width="80" height="80" />,
  d: <circle cx="50" cy="50" r="13" />,
  i: <rect x="42" y="4" width="16" height="92" />,
  u: <rect x="4" y="42" width="92" height="16" />,
};

/** Letters and shapes in rows, drawn big. small: for the contents. */
export default function Fig({ rows, k, small }: { rows: Bit[][]; k: 0 | 1; small?: boolean }) {
  return (
    <div className={small ? "jf jf-s" : "jf"}>
      {rows.map((row, i) => (
        <div key={i}>
          {row.map(([w, c, label], j) => w === ">" || w === "+" ? <span key={j} className="jf-op" aria-hidden="true">{w === ">" ? "→" : "+"}</span> : (
            <span key={j} className="jf-b">
              {SHAPE[w] ? <svg viewBox="0 0 100 100" fill={c && C[c]} aria-hidden="true">{SHAPE[w]}</svg> : <b lang="ko" style={{ color: c && C[c] }}>{w}</b>}
              {label && !small && <i>{label[k]}</i>}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
