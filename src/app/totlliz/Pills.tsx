import { pill } from "./ui";

/** One choice out of a few, as a row of buttons. */
export default function Pills({ label, items, at, onPick }: { label: string; items: string[]; at: number | null; onPick: (i: number) => void }) {
  return (
    <div role="group" aria-label={label} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
      {items.map((x, i) => (
        <button key={x} type="button" aria-pressed={i === at} className="btn btn-ghost" style={{ ...pill, borderColor: i === at ? "var(--ink)" : undefined }} onClick={() => onPick(i)}>{x}</button>
      ))}
    </div>
  );
}
